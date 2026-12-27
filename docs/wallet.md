# Carteira

O motor fica em `libs/wallet` e o app, em `apps/wallet`.

## Base open source

- **[viem](https://github.com/wevm/viem)** (MIT): chaves, assinatura e acesso à rede.
- **[@scure/bip39](https://github.com/paulmillr/scure-bip39)** (MIT): frase de recuperação.
- **[Wallet Stack](https://github.com/valora-xyz/wallet-stack)** (Apache 2.0): só referência de fluxos. É a base da Valora, mas
  é grande e lista NFTs pelos servidores dela.

## Chave

1. O app instala o gerador aleatório seguro do sistema (`expo-crypto`), porque o Hermes não traz Web Crypto.
2. `WalletVault.create()` gera 12 palavras em inglês (BIP-39) e a conta em `m/44'/60'/0'/0/0`, o mesmo endereço do MetaMask.
3. A frase vai para o `expo-secure-store`, só neste aparelho e só com ele desbloqueado.
4. O endereço é guardado à parte. Abrir o app não lê a chave; ela só é carregada para assinar.

O vault se recusa a criar ou importar por cima de uma carteira existente, porque isso apagaria a única cópia da chave.

## NFTs

1. **Lista:** API do Blockscout, paginada.
2. **Nome e imagem:** lidos do contrato (`tokenURI` ou `uri`). O Blockscout não devolve imagem nas testnets.
3. **IPFS:** pelo gateway `ipfs.filebase.io`. O `ipfs.io` e o `dweb.link` pararam de atender apps.

Qualquer pessoa pode mandar um NFT para qualquer carteira, então o conteúdo não é confiável. Só passam endereços `https`,
`ipfs` e dados embutidos do tipo esperado, com limite de tempo e tamanho.

As leituras são agrupadas por multicall. Sem isso, a galeria fazia uma consulta por cartão e o RPC público bloqueava parte.

## Testado e não testado

- **Testado em 27/12/2026:** criar, importar, errar a frase, ver a frase, saldo e galeria, no navegador; NFTs reais da Base
  Sepolia; imagens reais do Ethereum; pacote Android gerado.
- **Só simulado:** envios de moeda, ERC-20, ERC-721 e ERC-1155.
- **Não testado:** Android e iPhone reais. A conta é derivada em JavaScript, e isso pode ser lento em aparelho simples.

## Próximos passos

- Tela de envio, com confirmação e o custo antes de assinar.
- Biometria para ver a frase e para assinar.
- Lembrete até a pessoa guardar a frase, e tela para remover a carteira.
- Ícone próprio: hoje é igual ao do Transfer.
