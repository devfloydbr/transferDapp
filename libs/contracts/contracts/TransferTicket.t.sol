// SPDX-License-Identifier: MIT
pragma solidity ^0.8.39;

import {Test} from 'forge-std/Test.sol';
import {IAccessControl} from '@openzeppelin/contracts/access/IAccessControl.sol';
import {IERC721} from '@openzeppelin/contracts/token/ERC721/IERC721.sol';
import {IERC721Metadata} from '@openzeppelin/contracts/token/ERC721/extensions/IERC721Metadata.sol';
import {IERC721Errors} from '@openzeppelin/contracts/interfaces/draft-IERC6093.sol';
import {Pausable} from '@openzeppelin/contracts/utils/Pausable.sol';
import {Base64} from '@openzeppelin/contracts/utils/Base64.sol';
import {TransferTicket} from './TransferTicket.sol';

/// @dev Each test names the requirement of `.specs/features/ticket-contract/spec.md` that it proves.
contract TransferTicketTest is Test {
  uint64 private constant PRICE = 10_000;
  uint32 private constant SUPPLY = 3;

  TransferTicket private tickets;
  address private admin = makeAddr('admin');
  address private operator = makeAddr('operator');
  address private gate = makeAddr('gate');
  address private friend = makeAddr('friend');
  address private owner;
  uint256 private ownerKey;
  uint64 private endsAt;
  uint256 private eventId;
  uint256 private lotId;
  uint256 private orders;

  function setUp() public {
    vm.warp(1_800_000_000);
    (owner, ownerKey) = makeAddrAndKey('owner');
    endsAt = uint64(block.timestamp + 10 days);
    tickets = new TransferTicket(admin);
    bytes32 operatorRole = tickets.OPERATOR_ROLE();
    bytes32 gateRole = tickets.GATE_ROLE();
    vm.startPrank(admin);
    tickets.grantRole(operatorRole, operator);
    tickets.grantRole(gateRole, gate);
    vm.stopPrank();
    vm.startPrank(operator);
    eventId = tickets.createEvent('Festival', endsAt);
    lotId = tickets.createLot(eventId, SUPPLY, PRICE);
    vm.stopPrank();
  }

  // --- Issue ---------------------------------------------------------------

  function test_TKT01_02_StoresTheEventAndTheLot() public view {
    (string memory name, uint64 end, uint32 lotCount, bool cancelled) = tickets.events(eventId);
    assertEq(name, 'Festival');
    assertEq(end, endsAt);
    assertEq(lotCount, 1);
    assertFalse(cancelled);
    (uint256 lotEvent, uint32 number, uint32 supply, uint32 issued, uint64 price) = tickets.lots(lotId);
    assertEq(lotEvent, eventId);
    assertEq(number, 1);
    assertEq(supply, SUPPLY);
    assertEq(issued, 0);
    assertEq(price, PRICE);
  }

  function test_TKT01_EachEventHasItsOwnCode() public {
    vm.prank(operator);
    assertNotEq(tickets.createEvent('Festival', endsAt), eventId);
  }

  function test_TKT01_RejectsAnEventThatAlreadyEnded() public {
    vm.prank(operator);
    vm.expectRevert(TransferTicket.EndNotInFuture.selector);
    tickets.createEvent('Festival', uint64(block.timestamp));
  }

  function test_TKT03_04_IssuesNumberedTicketsAndKeepsTheLotTerms() public {
    for (uint32 number = 1; number <= SUPPLY; number++) {
      uint256 id = _issue(owner);
      (uint256 ticketLot, uint32 ticketNumber, , , , , ) = tickets.tickets(id);
      assertEq(ticketLot, lotId);
      assertEq(ticketNumber, number);
      assertEq(tickets.ownerOf(id), owner);
      _assertStatus(id, TransferTicket.Status.Active);
    }
    (, , uint32 supply, , uint64 price) = tickets.lots(lotId);
    assertEq(supply, SUPPLY);
    assertEq(price, PRICE);
  }

  function testFuzz_TKT05_NeverIssuesMoreThanTheLot(uint8 supply) public {
    vm.assume(supply > 0);
    vm.prank(operator);
    uint256 lot = tickets.createLot(eventId, supply, PRICE);
    for (uint256 i = 0; i < supply; i++) _issueFrom(lot, owner);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.LotSoldOut.selector);
    tickets.issue(lot, owner, 'one more');
  }

  function test_TKT06_RejectsARepeatedOrder() public {
    vm.startPrank(operator);
    tickets.issue(lotId, owner, 'order');
    vm.expectRevert(TransferTicket.OrderAlreadyIssued.selector);
    tickets.issue(lotId, friend, 'order');
  }

  function test_TKT07_RejectsIssuingAfterTheEnd() public {
    vm.warp(endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.issue(lotId, owner, 'order');
  }

  function test_TKT07_RejectsIssuingForACancelledEvent() public {
    vm.startPrank(operator);
    tickets.cancelEvent(eventId);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.issue(lotId, owner, 'order');
  }

  function test_TKT08_29_MetadataDescribesTheTicket() public {
    vm.startPrank(operator);
    uint256 quoted = tickets.createEvent('Noite "A"', endsAt);
    uint256 lot = tickets.createLot(quoted, 200, PRICE);
    uint256 id = tickets.issue(lot, owner, 'order');
    vm.stopPrank();
    assertEq(tickets.tokenURI(id), _metadata('Ativo', unicode'Não'));
    vm.prank(gate);
    tickets.checkIn(id);
    assertEq(tickets.tokenURI(id), _metadata('Usado', 'Sim'));
    vm.warp(endsAt);
    assertEq(tickets.tokenURI(id), _metadata(unicode'Lembrança', 'Sim'));
  }

  function test_TKT08_MetadataShowsListedAndCancelled() public {
    vm.startPrank(operator);
    uint256 lot = tickets.createLot(tickets.createEvent('Noite "A"', endsAt), 200, PRICE);
    uint256 id = tickets.issue(lot, owner, 'order');
    vm.stopPrank();
    _list(id, PRICE, endsAt);
    assertEq(tickets.tokenURI(id), _metadata('Anunciado', unicode'Não'));
    vm.prank(operator);
    tickets.cancelTicket(id);
    assertEq(tickets.tokenURI(id), _metadata('Cancelado', unicode'Não'));
  }

  function test_TKT08_RejectsMetadataOfAnUnknownTicket() public {
    vm.expectRevert(abi.encodeWithSelector(IERC721Errors.ERC721NonexistentToken.selector, 99));
    tickets.tokenURI(99);
  }

  // --- Gift ----------------------------------------------------------------

  function test_TKT09_GiftMovesTheTicketToTheSignedWallet() public {
    uint256 id = _issue(owner);
    _gift(id, friend);
    assertEq(tickets.ownerOf(id), friend);
    _assertStatus(id, TransferTicket.Status.Active);
  }

  function test_TKT09_RejectsAWalletOtherThanTheSignedOne() public {
    uint256 id = _issue(owner);
    bytes memory signature = _signGift(ownerKey, id, friend, endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.gift(id, operator, endsAt, signature);
  }

  function testFuzz_TKT10_RejectsAnySignerButTheOwner(uint256 key) public {
    key = bound(key, 1, type(uint128).max);
    vm.assume(vm.addr(key) != owner);
    uint256 id = _issue(owner);
    bytes memory signature = _signGift(key, id, friend, endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.gift(id, friend, endsAt, signature);
  }

  function test_TKT11_RejectsAUsedGiftSignatureEvenIfTheTicketComesBack() public {
    (address other, uint256 otherKey) = makeAddrAndKey('other');
    uint256 id = _issue(owner);
    bytes memory first = _signGift(ownerKey, id, other, endsAt);
    vm.startPrank(operator);
    tickets.gift(id, other, endsAt, first);
    tickets.gift(id, owner, endsAt, _signGift(otherKey, id, owner, endsAt));
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.gift(id, other, endsAt, first);
  }

  function test_TKT12_RejectsAnExpiredGift() public {
    uint256 id = _issue(owner);
    uint64 deadline = uint64(block.timestamp + 1 hours);
    bytes memory signature = _signGift(ownerKey, id, friend, deadline);
    vm.warp(deadline);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.Expired.selector);
    tickets.gift(id, friend, deadline, signature);
  }

  function test_TKT13_RejectsStandardTransfersBeforeTheEnd() public {
    uint256 id = _issue(owner);
    vm.startPrank(owner);
    tickets.approve(friend, id);
    vm.expectRevert(TransferTicket.TransferLocked.selector);
    tickets.transferFrom(owner, friend, id);
    vm.expectRevert(TransferTicket.TransferLocked.selector);
    tickets.safeTransferFrom(owner, friend, id);
    vm.stopPrank();
    vm.prank(friend);
    vm.expectRevert(TransferTicket.TransferLocked.selector);
    tickets.transferFrom(owner, friend, id);
  }

  function test_TKT14_RejectsAGiftSentByAnyoneElse() public {
    uint256 id = _issue(owner);
    bytes memory signature = _signGift(ownerKey, id, friend, endsAt);
    _expectMissingRole(owner, tickets.OPERATOR_ROLE());
    vm.prank(owner);
    tickets.gift(id, friend, endsAt, signature);
  }

  // --- Resale --------------------------------------------------------------

  function test_TKT15_ListingReservesTheTicket() public {
    uint256 id = _issue(owner);
    uint64 until = uint64(block.timestamp + 1 days);
    _list(id, PRICE, until);
    _assertStatus(id, TransferTicket.Status.Listed);
    assertEq(tickets.ownerOf(id), owner);
    (, , , , , uint64 listedUntil, uint64 listedPrice) = tickets.tickets(id);
    assertEq(listedUntil, until);
    assertEq(listedPrice, PRICE);
  }

  function testFuzz_TKT16_RejectsAPriceAboveTheLot(uint64 price) public {
    price = uint64(bound(price, PRICE + 1, type(uint64).max));
    uint256 id = _issue(owner);
    bytes memory signature = _signListing(ownerKey, id, price, endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.PriceAboveLot.selector);
    tickets.list(id, price, endsAt, signature);
  }

  function test_TKT17_RejectsAListingThatOutlivesTheEvent() public {
    uint256 id = _issue(owner);
    bytes memory signature = _signListing(ownerKey, id, PRICE, endsAt + 1);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.ListingOutlivesEvent.selector);
    tickets.list(id, PRICE, endsAt + 1, signature);
  }

  function test_TKT18_19_SaleDeliversTheTicketAndRecordsIt() public {
    uint256 id = _issue(owner);
    _list(id, 9_000, endsAt);
    vm.expectEmit(address(tickets));
    emit TransferTicket.TicketSold(id, owner, friend, 9_000);
    vm.prank(operator);
    tickets.confirmSale(id, friend);
    assertEq(tickets.ownerOf(id), friend);
    _assertStatus(id, TransferTicket.Status.Active);
  }

  function test_TKT18_RejectsASaleWithoutAListing() public {
    uint256 id = _issue(owner);
    _expectStatusError(TransferTicket.Status.Active);
    vm.prank(operator);
    tickets.confirmSale(id, friend);
  }

  function test_TKT20_21_AnExpiredListingCannotSellAndFreesTheTicket() public {
    uint256 id = _issue(owner);
    uint64 until = uint64(block.timestamp + 1 days);
    _list(id, PRICE, until);
    vm.warp(until - 1);
    _assertStatus(id, TransferTicket.Status.Listed);
    vm.warp(until);
    _assertStatus(id, TransferTicket.Status.Active);
    _expectStatusError(TransferTicket.Status.Active);
    vm.prank(operator);
    tickets.confirmSale(id, friend);
    _gift(id, friend);
    assertEq(tickets.ownerOf(id), friend);
  }

  function test_TKT22_UnlistingFreesTheTicketInTheSameWallet() public {
    uint256 id = _issue(owner);
    _list(id, PRICE, endsAt);
    vm.prank(operator);
    tickets.unlist(id);
    _assertStatus(id, TransferTicket.Status.Active);
    assertEq(tickets.ownerOf(id), owner);
  }

  function test_TKT23_RejectsAWrongRepeatedOrExpiredListingSignature() public {
    uint256 id = _issue(owner);
    (, uint256 strangerKey) = makeAddrAndKey('stranger');
    uint64 until = uint64(block.timestamp + 1 days);
    bytes memory wrong = _signListing(strangerKey, id, PRICE, until);
    bytes memory right = _signListing(ownerKey, id, PRICE, until);
    vm.startPrank(operator);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.list(id, PRICE, until, wrong);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.list(id, PRICE - 1, until, right);
    tickets.list(id, PRICE, until, right);
    tickets.unlist(id);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.list(id, PRICE, until, right);
    bytes memory fresh = _signListing(ownerKey, id, PRICE, until);
    vm.warp(until);
    vm.expectRevert(TransferTicket.Expired.selector);
    tickets.list(id, PRICE, until, fresh);
  }

  // --- Entry and souvenir --------------------------------------------------

  function test_TKT24_25_ATicketEntersOnlyOnce() public {
    uint256 id = _issue(owner);
    vm.startPrank(gate);
    tickets.checkIn(id);
    _assertStatus(id, TransferTicket.Status.Used);
    (, , uint64 usedAt, , , , ) = tickets.tickets(id);
    assertEq(usedAt, block.timestamp);
    _expectStatusError(TransferTicket.Status.Used);
    tickets.checkIn(id);
  }

  function test_TKT25_RejectsEntryWhenListedCancelledOrOver() public {
    uint256 listed = _issue(owner);
    uint256 cancelled = _issue(owner);
    _list(listed, PRICE, endsAt);
    vm.prank(operator);
    tickets.cancelTicket(cancelled);
    vm.startPrank(gate);
    _expectStatusError(TransferTicket.Status.Listed);
    tickets.checkIn(listed);
    _expectStatusError(TransferTicket.Status.Cancelled);
    tickets.checkIn(cancelled);
    vm.warp(endsAt);
    _expectStatusError(TransferTicket.Status.Souvenir);
    tickets.checkIn(listed);
  }

  function test_TKT26_OnlyTheGateChecksIn() public {
    uint256 id = _issue(owner);
    _expectMissingRole(operator, tickets.GATE_ROLE());
    vm.prank(operator);
    tickets.checkIn(id);
  }

  function test_TKT27_29_EveryValidTicketBecomesASouvenir() public {
    uint256 active = _issue(owner);
    uint256 used = _issue(owner);
    uint256 listed = _issue(owner);
    vm.prank(gate);
    tickets.checkIn(used);
    _list(listed, PRICE, endsAt);
    vm.warp(endsAt - 1);
    _assertStatus(active, TransferTicket.Status.Active);
    vm.warp(endsAt);
    _assertStatus(active, TransferTicket.Status.Souvenir);
    _assertStatus(used, TransferTicket.Status.Souvenir);
    _assertStatus(listed, TransferTicket.Status.Souvenir);
    (, , uint64 unusedAt, , , , ) = tickets.tickets(active);
    (, , uint64 usedAt, , , , ) = tickets.tickets(used);
    assertEq(unusedAt, 0);
    assertEq(usedAt, 1_800_000_000);
  }

  function test_TKT28_ASouvenirMovesFreely() public {
    uint256 id = _issue(owner);
    vm.warp(endsAt);
    vm.prank(owner);
    tickets.transferFrom(owner, friend, id);
    assertEq(tickets.ownerOf(id), friend);
  }

  function test_TKT28_WalletsRecogniseAStandardNft() public view {
    assertTrue(tickets.supportsInterface(type(IERC721).interfaceId));
    assertTrue(tickets.supportsInterface(type(IERC721Metadata).interfaceId));
  }

  // --- Cancel and reschedule -----------------------------------------------

  function test_TKT30_CancellingKeepsTheTicketInTheWallet() public {
    uint256 active = _issue(owner);
    uint256 listed = _issue(owner);
    _list(listed, PRICE, endsAt);
    vm.startPrank(operator);
    tickets.cancelTicket(active);
    tickets.cancelTicket(listed);
    vm.stopPrank();
    vm.warp(endsAt);
    _assertStatus(active, TransferTicket.Status.Cancelled);
    _assertStatus(listed, TransferTicket.Status.Cancelled);
    assertEq(tickets.ownerOf(active), owner);
    vm.prank(owner);
    vm.expectRevert(TransferTicket.TransferLocked.selector);
    tickets.transferFrom(owner, friend, active);
  }

  function test_TKT31_RejectsCancellingUsedTicketsAndSouvenirs() public {
    uint256 used = _issue(owner);
    uint256 active = _issue(owner);
    vm.prank(gate);
    tickets.checkIn(used);
    vm.startPrank(operator);
    _expectStatusError(TransferTicket.Status.Used);
    tickets.cancelTicket(used);
    vm.warp(endsAt);
    _expectStatusError(TransferTicket.Status.Souvenir);
    tickets.cancelTicket(active);
  }

  function test_TKT32_CancellingTheEventSparesOnlyUsedTickets() public {
    uint256 active = _issue(owner);
    uint256 used = _issue(owner);
    uint256 listed = _issue(owner);
    vm.prank(gate);
    tickets.checkIn(used);
    _list(listed, PRICE, endsAt);
    vm.prank(operator);
    tickets.cancelEvent(eventId);
    _assertStatus(active, TransferTicket.Status.Cancelled);
    _assertStatus(listed, TransferTicket.Status.Cancelled);
    _assertStatus(used, TransferTicket.Status.Used);
    vm.warp(endsAt);
    _assertStatus(active, TransferTicket.Status.Cancelled);
    _assertStatus(used, TransferTicket.Status.Souvenir);
  }

  function test_TKT32_RejectsCancellingAnEventThatEnded() public {
    vm.warp(endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.cancelEvent(eventId);
  }

  function test_TKT33_ReschedulingMovesTheEnd() public {
    uint256 id = _issue(owner);
    vm.prank(operator);
    tickets.reschedule(eventId, endsAt + 5 days);
    vm.warp(endsAt);
    _assertStatus(id, TransferTicket.Status.Active);
    vm.warp(endsAt + 5 days);
    _assertStatus(id, TransferTicket.Status.Souvenir);
  }

  function test_TKT33_RejectsAnEndInThePast() public {
    vm.prank(operator);
    vm.expectRevert(TransferTicket.EndNotInFuture.selector);
    tickets.reschedule(eventId, uint64(block.timestamp));
  }

  function test_TKT34_RejectsReschedulingAfterTheEnd() public {
    vm.warp(endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.reschedule(eventId, endsAt + 1 days);
  }

  function test_TKT34_RejectsReschedulingACancelledEvent() public {
    vm.startPrank(operator);
    tickets.cancelEvent(eventId);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.reschedule(eventId, endsAt + 1 days);
  }

  // --- Protection ----------------------------------------------------------

  function test_TKT35_NoRoleMovesATicketWithoutTheOwner() public {
    uint256 id = _issue(owner);
    address[3] memory roles = [admin, operator, gate];
    for (uint256 i = 0; i < roles.length; i++) {
      vm.prank(roles[i]);
      vm.expectRevert();
      tickets.transferFrom(owner, roles[i], id);
    }
    vm.startPrank(operator);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.gift(id, operator, endsAt, '');
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.list(id, 0, endsAt, '');
    vm.stopPrank();
    vm.warp(endsAt);
    for (uint256 i = 0; i < roles.length; i++) {
      vm.prank(roles[i]);
      vm.expectRevert(abi.encodeWithSelector(IERC721Errors.ERC721InsufficientApproval.selector, roles[i], id));
      tickets.transferFrom(owner, roles[i], id);
    }
    assertEq(tickets.ownerOf(id), owner);
  }

  function test_TKT36_EveryRestrictedCallNeedsItsRole() public {
    uint256 id = _issue(owner);
    bytes[] memory calls = _operatorCalls(id);
    for (uint256 i = 0; i < calls.length; i++) {
      _assertNeedsRole(gate, calls[i], tickets.OPERATOR_ROLE());
      _assertNeedsRole(admin, calls[i], tickets.OPERATOR_ROLE());
    }
    _assertNeedsRole(operator, abi.encodeCall(tickets.checkIn, (id)), tickets.GATE_ROLE());
    _assertNeedsRole(operator, abi.encodeCall(tickets.pause, ()), bytes32(0));
    _assertNeedsRole(operator, abi.encodeCall(tickets.unpause, ()), bytes32(0));
    _assertNeedsRole(
      operator,
      abi.encodeCall(tickets.grantRole, (tickets.GATE_ROLE(), operator)),
      bytes32(0)
    );
  }

  function test_TKT37_PauseStopsEveryOperation() public {
    uint256 id = _issue(owner);
    vm.prank(admin);
    tickets.pause();
    bytes[] memory calls = _operatorCalls(id);
    for (uint256 i = 0; i < calls.length; i++) _assertPaused(operator, calls[i]);
    _assertPaused(gate, abi.encodeCall(tickets.checkIn, (id)));
    vm.prank(admin);
    tickets.unpause();
    vm.prank(gate);
    tickets.checkIn(id);
    _assertStatus(id, TransferTicket.Status.Used);
  }

  function test_TKT38_PauseKeepsReadsAndSouvenirTransfers() public {
    uint256 id = _issue(owner);
    vm.prank(admin);
    tickets.pause();
    _assertStatus(id, TransferTicket.Status.Active);
    vm.warp(endsAt);
    vm.prank(owner);
    tickets.transferFrom(owner, friend, id);
    assertEq(tickets.ownerOf(id), friend);
  }

  function test_TKT39_ARevokedRoleStopsWorking() public {
    bytes32 role = tickets.OPERATOR_ROLE();
    vm.prank(admin);
    tickets.revokeRole(role, operator);
    _expectMissingRole(operator, role);
    vm.prank(operator);
    tickets.issue(lotId, owner, 'order');
  }

  function test_TKT40_RejectsCelo() public {
    vm.deal(owner, 1 ether);
    vm.prank(owner);
    (bool accepted, ) = address(tickets).call{value: 1}('');
    assertFalse(accepted);
  }

  // --- Edge cases ----------------------------------------------------------

  function test_TKT47_RejectsTheZeroAddress() public {
    uint256 given = _issue(owner);
    uint256 sold = _issue(owner);
    bytes memory signature = _signGift(ownerKey, given, address(0), endsAt);
    _list(sold, PRICE, endsAt);
    bytes memory reason = abi.encodeWithSelector(IERC721Errors.ERC721InvalidReceiver.selector, address(0));
    vm.startPrank(operator);
    vm.expectRevert(reason);
    tickets.issue(lotId, address(0), 'order');
    vm.expectRevert(reason);
    tickets.gift(given, address(0), endsAt, signature);
    vm.expectRevert(reason);
    tickets.confirmSale(sold, address(0));
  }

  function test_TKT48_RejectsTheSellerAsBuyer() public {
    uint256 id = _issue(owner);
    _list(id, PRICE, endsAt);
    vm.prank(operator);
    vm.expectRevert(TransferTicket.BuyerIsSeller.selector);
    tickets.confirmSale(id, owner);
  }

  function test_TKT49_RejectsAnEmptyLot() public {
    vm.prank(operator);
    vm.expectRevert(TransferTicket.EmptyLot.selector);
    tickets.createLot(eventId, 0, PRICE);
  }

  function test_TKT50_AcceptsACourtesyLot() public {
    vm.prank(operator);
    uint256 lot = tickets.createLot(eventId, 1, 0);
    assertEq(tickets.ownerOf(_issueFrom(lot, owner)), owner);
  }

  function test_TKT51_OnlyTheFirstOfTwoRivalOperationsWins() public {
    uint256 id = _issue(owner);
    bytes memory giftSignature = _signGift(ownerKey, id, friend, endsAt);
    bytes memory listSignature = _signListing(ownerKey, id, PRICE, endsAt);
    vm.startPrank(operator);
    tickets.gift(id, friend, endsAt, giftSignature);
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.list(id, PRICE, endsAt, listSignature);
    assertEq(tickets.ownerOf(id), friend);
  }

  function test_TKT52_AChangeOfWalletVoidsOlderSignatures() public {
    (address other, uint256 otherKey) = makeAddrAndKey('other');
    uint256 id = _issue(owner);
    bytes memory unused = _signGift(ownerKey, id, friend, endsAt);
    vm.startPrank(operator);
    tickets.gift(id, other, endsAt, _signGift(ownerKey, id, other, endsAt));
    tickets.gift(id, owner, endsAt, _signGift(otherKey, id, owner, endsAt));
    vm.expectRevert(TransferTicket.InvalidSignature.selector);
    tickets.gift(id, friend, endsAt, unused);
  }

  function test_LotsNeedAnOpenEvent() public {
    vm.startPrank(operator);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.createLot(99, SUPPLY, PRICE);
    vm.expectRevert(TransferTicket.EventClosed.selector);
    tickets.issue(99, owner, 'order');
  }

  // --- Helpers -------------------------------------------------------------

  function _issue(address to) private returns (uint256) {
    return _issueFrom(lotId, to);
  }

  function _issueFrom(uint256 lot, address to) private returns (uint256) {
    vm.prank(operator);
    return tickets.issue(lot, to, bytes32(++orders));
  }

  function _gift(uint256 id, address to) private {
    bytes memory signature = _signGift(ownerKey, id, to, endsAt);
    vm.prank(operator);
    tickets.gift(id, to, endsAt, signature);
  }

  function _list(uint256 id, uint64 price, uint64 until) private {
    bytes memory signature = _signListing(ownerKey, id, price, until);
    vm.prank(operator);
    tickets.list(id, price, until, signature);
  }

  function _signGift(uint256 key, uint256 id, address to, uint64 deadline) private view returns (bytes memory) {
    bytes32 typeHash = keccak256('Gift(uint256 ticketId,address to,uint256 nonce,uint64 deadline)');
    return _sign(key, keccak256(abi.encode(typeHash, id, to, _nonce(id), deadline)));
  }

  function _signListing(uint256 key, uint256 id, uint64 price, uint64 until) private view returns (bytes memory) {
    bytes32 typeHash = keccak256('Listing(uint256 ticketId,uint64 priceCents,uint256 nonce,uint64 listedUntil)');
    return _sign(key, keccak256(abi.encode(typeHash, id, price, _nonce(id), until)));
  }

  function _sign(uint256 key, bytes32 structHash) private view returns (bytes memory) {
    bytes32 domain = keccak256(
      abi.encode(
        keccak256('EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)'),
        keccak256('Transfer Ticket'),
        keccak256('1'),
        block.chainid,
        address(tickets)
      )
    );
    (uint8 v, bytes32 r, bytes32 s) = vm.sign(key, keccak256(abi.encodePacked(hex'1901', domain, structHash)));
    return abi.encodePacked(r, s, v);
  }

  function _nonce(uint256 id) private view returns (uint256 nonce) {
    (, , , , nonce, , ) = tickets.tickets(id);
  }

  function _operatorCalls(uint256 id) private view returns (bytes[] memory calls) {
    calls = new bytes[](10);
    calls[0] = abi.encodeCall(tickets.createEvent, ('Festival', endsAt));
    calls[1] = abi.encodeCall(tickets.createLot, (eventId, SUPPLY, PRICE));
    calls[2] = abi.encodeCall(tickets.issue, (lotId, owner, 'order'));
    calls[3] = abi.encodeCall(tickets.gift, (id, friend, endsAt, ''));
    calls[4] = abi.encodeCall(tickets.list, (id, PRICE, endsAt, ''));
    calls[5] = abi.encodeCall(tickets.unlist, (id));
    calls[6] = abi.encodeCall(tickets.confirmSale, (id, friend));
    calls[7] = abi.encodeCall(tickets.cancelTicket, (id));
    calls[8] = abi.encodeCall(tickets.cancelEvent, (eventId));
    calls[9] = abi.encodeCall(tickets.reschedule, (eventId, endsAt));
  }

  function _assertNeedsRole(address caller, bytes memory data, bytes32 role) private {
    _assertRevert(
      caller,
      data,
      abi.encodeWithSelector(IAccessControl.AccessControlUnauthorizedAccount.selector, caller, role)
    );
  }

  function _assertPaused(address caller, bytes memory data) private {
    _assertRevert(caller, data, abi.encodeWithSelector(Pausable.EnforcedPause.selector));
  }

  function _assertRevert(address caller, bytes memory data, bytes memory expected) private {
    vm.prank(caller);
    (bool ok, bytes memory reason) = address(tickets).call(data);
    assertFalse(ok);
    assertEq(reason, expected);
  }

  function _expectMissingRole(address caller, bytes32 role) private {
    vm.expectRevert(abi.encodeWithSelector(IAccessControl.AccessControlUnauthorizedAccount.selector, caller, role));
  }

  function _expectStatusError(TransferTicket.Status current) private {
    vm.expectRevert(abi.encodeWithSelector(TransferTicket.WrongStatus.selector, current));
  }

  function _assertStatus(uint256 id, TransferTicket.Status expected) private view {
    assertEq(uint256(tickets.statusOf(id)), uint256(expected));
  }

  function _metadata(string memory status, string memory attended) private pure returns (string memory) {
    bytes memory json = abi.encodePacked(
      unicode'{"name":"Noite \\"A\\", Lote 1, nº 1 de 200","attributes":[',
      unicode'{"trait_type":"Evento","value":"Noite \\"A\\""},',
      '{"trait_type":"Lote","value":1},',
      unicode'{"trait_type":"Número","value":1},',
      '{"trait_type":"Quantidade do lote","value":200},',
      '{"trait_type":"Estado","value":"',
      status,
      unicode'"},{"trait_type":"Presença","value":"',
      attended,
      '"}]}'
    );
    return string.concat('data:application/json;base64,', Base64.encode(json));
  }
}
