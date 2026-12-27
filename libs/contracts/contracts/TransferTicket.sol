// SPDX-License-Identifier: MIT
pragma solidity ^0.8.39;

import {AccessControl} from '@openzeppelin/contracts/access/AccessControl.sol';
import {ERC721} from '@openzeppelin/contracts/token/ERC721/ERC721.sol';
import {Base64} from '@openzeppelin/contracts/utils/Base64.sol';
import {EIP712} from '@openzeppelin/contracts/utils/cryptography/EIP712.sol';
import {SignatureChecker} from '@openzeppelin/contracts/utils/cryptography/SignatureChecker.sol';
import {Pausable} from '@openzeppelin/contracts/utils/Pausable.sol';
import {Strings} from '@openzeppelin/contracts/utils/Strings.sol';

/// @title Transfer event tickets
/// @notice Until the event ends, a ticket only moves with its owner's signature, sent by Transfer's operator, which
/// pays the network fee. After that it is a souvenir and moves like any other NFT. Money never touches this contract:
/// prices are in cents of real and are paid with Pix.
contract TransferTicket is ERC721, EIP712, AccessControl, Pausable {
  using Strings for uint256;

  bytes32 public constant OPERATOR_ROLE = keccak256('OPERATOR_ROLE');
  bytes32 public constant GATE_ROLE = keccak256('GATE_ROLE');

  bytes32 private constant GIFT_TYPEHASH =
    keccak256('Gift(uint256 ticketId,address to,uint256 nonce,uint64 deadline)');
  bytes32 private constant LISTING_TYPEHASH =
    keccak256('Listing(uint256 ticketId,uint64 priceCents,uint256 nonce,uint64 listedUntil)');

  enum Status {
    Active,
    Listed,
    Used,
    Souvenir,
    Cancelled
  }

  struct EventInfo {
    string name;
    uint64 endsAt;
    uint32 lotCount;
    bool cancelled;
  }

  struct Lot {
    uint256 eventId;
    uint32 number;
    uint32 supply;
    uint32 issued;
    uint64 priceCents;
  }

  struct Ticket {
    uint256 lotId;
    uint32 number;
    uint64 usedAt;
    bool cancelled;
    /// Part of every owner signature. It grows on each use and each change of wallet, which voids older signatures.
    uint256 nonce;
    uint64 listedUntil;
    uint64 listedPriceCents;
  }

  mapping(uint256 eventId => EventInfo) public events;
  mapping(uint256 lotId => Lot) public lots;
  mapping(uint256 ticketId => Ticket) public tickets;
  mapping(bytes32 orderId => bool) public orderIssued;

  uint256 private _lastEventId;
  uint256 private _lastLotId;
  uint256 private _lastTicketId;

  event EventCreated(uint256 indexed eventId, string name, uint64 endsAt);
  event EventRescheduled(uint256 indexed eventId, uint64 endsAt);
  event EventCancelled(uint256 indexed eventId);
  event LotCreated(uint256 indexed lotId, uint256 indexed eventId, uint32 number, uint32 supply, uint64 priceCents);
  event TicketIssued(uint256 indexed ticketId, uint256 indexed lotId, bytes32 indexed orderId, uint32 number);
  event TicketGifted(uint256 indexed ticketId, address indexed from, address indexed to);
  event TicketListed(uint256 indexed ticketId, uint64 priceCents, uint64 listedUntil);
  event TicketUnlisted(uint256 indexed ticketId);
  event TicketSold(uint256 indexed ticketId, address indexed seller, address indexed buyer, uint64 priceCents);
  event TicketUsed(uint256 indexed ticketId);
  event TicketCancelled(uint256 indexed ticketId);

  error EndNotInFuture();
  error EventClosed();
  error EmptyLot();
  error LotSoldOut();
  error OrderAlreadyIssued();
  error WrongStatus(Status current);
  error InvalidSignature();
  error Expired();
  error TransferLocked();
  error PriceAboveLot();
  error ListingOutlivesEvent();
  error BuyerIsSeller();

  constructor(address admin) ERC721('Transfer Ticket', 'TICKET') EIP712('Transfer Ticket', '1') {
    _grantRole(DEFAULT_ADMIN_ROLE, admin);
  }

  // --- Events and lots -----------------------------------------------------

  function createEvent(
    string calldata name,
    uint64 endsAt
  ) external onlyRole(OPERATOR_ROLE) whenNotPaused returns (uint256 eventId) {
    if (endsAt <= block.timestamp) revert EndNotInFuture();
    eventId = ++_lastEventId;
    events[eventId] = EventInfo({name: name, endsAt: endsAt, lotCount: 0, cancelled: false});
    emit EventCreated(eventId, name, endsAt);
  }

  function reschedule(uint256 eventId, uint64 endsAt) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    _requireOpen(eventId);
    if (endsAt <= block.timestamp) revert EndNotInFuture();
    events[eventId].endsAt = endsAt;
    emit EventRescheduled(eventId, endsAt);
  }

  /// @notice Voids every ticket of the event that was not used, without touching them one by one.
  function cancelEvent(uint256 eventId) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    _requireOpen(eventId);
    events[eventId].cancelled = true;
    emit EventCancelled(eventId);
  }

  function createLot(
    uint256 eventId,
    uint32 supply,
    uint64 priceCents
  ) external onlyRole(OPERATOR_ROLE) whenNotPaused returns (uint256 lotId) {
    _requireOpen(eventId);
    if (supply == 0) revert EmptyLot();
    lotId = ++_lastLotId;
    uint32 number = ++events[eventId].lotCount;
    lots[lotId] = Lot({eventId: eventId, number: number, supply: supply, issued: 0, priceCents: priceCents});
    emit LotCreated(lotId, eventId, number, supply, priceCents);
  }

  // --- Tickets -------------------------------------------------------------

  /// @param orderId Random code of the order, one per ticket. It is public: never derive it from the Pix or the person.
  function issue(
    uint256 lotId,
    address to,
    bytes32 orderId
  ) external onlyRole(OPERATOR_ROLE) whenNotPaused returns (uint256 ticketId) {
    Lot storage lot = lots[lotId];
    _requireOpen(lot.eventId);
    if (orderIssued[orderId]) revert OrderAlreadyIssued();
    if (lot.issued == lot.supply) revert LotSoldOut();
    orderIssued[orderId] = true;
    ticketId = ++_lastTicketId;
    Ticket storage ticket = tickets[ticketId];
    ticket.lotId = lotId;
    ticket.number = ++lot.issued;
    // Not _safeMint: a wallet that is a contract could refuse a ticket that was already paid for.
    _mint(to, ticketId);
    emit TicketIssued(ticketId, lotId, orderId, ticket.number);
  }

  function gift(
    uint256 ticketId,
    address to,
    uint64 deadline,
    bytes calldata signature
  ) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    _requireStatus(ticketId, Status.Active);
    if (block.timestamp >= deadline) revert Expired();
    address from = ownerOf(ticketId);
    uint256 nonce = tickets[ticketId].nonce;
    _requireSignature(from, keccak256(abi.encode(GIFT_TYPEHASH, ticketId, to, nonce, deadline)), signature);
    _move(ticketId, to);
    emit TicketGifted(ticketId, from, to);
  }

  /// @notice Reserves the ticket for sale. When `listedUntil` passes, it is active again without any transaction.
  function list(
    uint256 ticketId,
    uint64 priceCents,
    uint64 listedUntil,
    bytes calldata signature
  ) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    _requireStatus(ticketId, Status.Active);
    if (block.timestamp >= listedUntil) revert Expired();
    Ticket storage ticket = tickets[ticketId];
    Lot storage lot = lots[ticket.lotId];
    if (priceCents > lot.priceCents) revert PriceAboveLot();
    if (listedUntil > events[lot.eventId].endsAt) revert ListingOutlivesEvent();
    bytes32 structHash = keccak256(abi.encode(LISTING_TYPEHASH, ticketId, priceCents, ticket.nonce, listedUntil));
    _requireSignature(ownerOf(ticketId), structHash, signature);
    ticket.nonce++;
    ticket.listedUntil = listedUntil;
    ticket.listedPriceCents = priceCents;
    emit TicketListed(ticketId, priceCents, listedUntil);
  }

  function unlist(uint256 ticketId) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    _requireStatus(ticketId, Status.Listed);
    tickets[ticketId].listedUntil = 0;
    emit TicketUnlisted(ticketId);
  }

  /// @notice Delivers a listed ticket. The contract cannot see the Pix: the operator must have confirmed it.
  function confirmSale(uint256 ticketId, address buyer) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    _requireStatus(ticketId, Status.Listed);
    address seller = ownerOf(ticketId);
    if (buyer == seller) revert BuyerIsSeller();
    tickets[ticketId].listedUntil = 0;
    _move(ticketId, buyer);
    emit TicketSold(ticketId, seller, buyer, tickets[ticketId].listedPriceCents);
  }

  function checkIn(uint256 ticketId) external onlyRole(GATE_ROLE) whenNotPaused {
    _requireStatus(ticketId, Status.Active);
    tickets[ticketId].usedAt = uint64(block.timestamp);
    emit TicketUsed(ticketId);
  }

  function cancelTicket(uint256 ticketId) external onlyRole(OPERATOR_ROLE) whenNotPaused {
    Status status = statusOf(ticketId);
    if (status != Status.Active && status != Status.Listed) revert WrongStatus(status);
    tickets[ticketId].cancelled = true;
    emit TicketCancelled(ticketId);
  }

  // --- Administration ------------------------------------------------------

  /// @notice Stops everything except reads and souvenir transfers, which belong to their owners.
  function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
    _pause();
  }

  function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
    _unpause();
  }

  // --- Reads ---------------------------------------------------------------

  function statusOf(uint256 ticketId) public view returns (Status) {
    _requireOwned(ticketId);
    Ticket storage ticket = tickets[ticketId];
    EventInfo storage info = events[lots[ticket.lotId].eventId];
    if (ticket.cancelled || (info.cancelled && ticket.usedAt == 0)) return Status.Cancelled;
    if (block.timestamp >= info.endsAt) return Status.Souvenir;
    if (ticket.usedAt != 0) return Status.Used;
    if (block.timestamp < ticket.listedUntil) return Status.Listed;
    return Status.Active;
  }

  function tokenURI(uint256 ticketId) public view override returns (string memory) {
    Status status = statusOf(ticketId);
    Ticket storage ticket = tickets[ticketId];
    Lot storage lot = lots[ticket.lotId];
    string memory eventName = Strings.escapeJSON(events[lot.eventId].name);
    string memory lotNumber = uint256(lot.number).toString();
    string memory number = uint256(ticket.number).toString();
    string memory supply = uint256(lot.supply).toString();
    string memory title = string.concat(eventName, ', Lote ', lotNumber, unicode', nº ', number, ' de ', supply);
    string memory place = string.concat(
      '{"trait_type":"Evento","value":"',
      eventName,
      '"},{"trait_type":"Lote","value":',
      lotNumber,
      unicode'},{"trait_type":"Número","value":',
      number,
      '},{"trait_type":"Quantidade do lote","value":',
      supply
    );
    string memory state = string.concat(
      '},{"trait_type":"Estado","value":"',
      _statusName(status),
      unicode'"},{"trait_type":"Presença","value":"',
      ticket.usedAt == 0 ? unicode'Não' : 'Sim',
      '"}]}'
    );
    string memory json = string.concat('{"name":"', title, '","attributes":[', place, state);
    return string.concat('data:application/json;base64,', Base64.encode(bytes(json)));
  }

  function supportsInterface(bytes4 interfaceId) public view override(ERC721, AccessControl) returns (bool) {
    return super.supportsInterface(interfaceId);
  }

  // --- Internals -----------------------------------------------------------

  /// @dev Every standard ERC-721 transfer ends here, so this is what keeps a live ticket inside Transfer.
  function _update(address to, uint256 ticketId, address auth) internal override returns (address from) {
    if (_ownerOf(ticketId) != address(0) && statusOf(ticketId) != Status.Souvenir) revert TransferLocked();
    return super._update(to, ticketId, auth);
  }

  /// @dev Skips the lock above. Callers must have checked the owner's signature.
  function _move(uint256 ticketId, address to) private {
    if (to == address(0)) revert ERC721InvalidReceiver(address(0));
    tickets[ticketId].nonce++;
    super._update(to, ticketId, address(0));
  }

  function _requireOpen(uint256 eventId) private view {
    EventInfo storage info = events[eventId];
    // An unknown event has no end, so it is closed too.
    if (info.cancelled || block.timestamp >= info.endsAt) revert EventClosed();
  }

  function _requireStatus(uint256 ticketId, Status expected) private view {
    Status current = statusOf(ticketId);
    if (current != expected) revert WrongStatus(current);
  }

  function _requireSignature(address signer, bytes32 structHash, bytes calldata signature) private view {
    if (!SignatureChecker.isValidSignatureNow(signer, _hashTypedDataV4(structHash), signature)) {
      revert InvalidSignature();
    }
  }

  function _statusName(Status status) private pure returns (string memory) {
    if (status == Status.Active) return 'Ativo';
    if (status == Status.Listed) return 'Anunciado';
    if (status == Status.Used) return 'Usado';
    if (status == Status.Souvenir) return unicode'Lembrança';
    return 'Cancelado';
  }
}
