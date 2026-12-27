# História

## 2021: o hackathon

O Transfer nasceu no hackathon **DeFi para o Brasil**, da Celo, em novembro de 2021. O evento era só para brasileiros, dava
cerca de R$ 100 mil em prêmios e fazia parte da iniciativa DeFi for the People, junto do hackathon global Make Crypto Mobile.

Segundo o Floyd, o time venceu na categoria de dApps e games. Não encontramos na internet a página de vencedores que
confirme isso: o Medium e o Devpost recusam leitura automática, e o site do evento saiu do ar. Onde procurar:

- [Covering Celo, Issue 6](https://medium.com/cypher-core/covering-celo-december-2021-d82d39a6ae8c), com a manchete "Winners
  for Brazil Announced"
- [Galeria do Make Crypto Mobile no Devpost](https://mobiledefi.devpost.com/project-gallery)
- [Canaltech, sobre o hackathon](https://canaltech.com.br/eventos/defi-foca-no-brasil-e-promove-hackathon-com-ate-r14-mi-em-premios-201128/)

## O app original

O lema era "DeFi para todos": um app para melhorar a experiência em eventos de entretenimento. Código na branch `dev` e no
repositório [transferDappApi](https://github.com/devfloydbr/transferDappApi).

- **App:** Expo 43, React Native 0.64, styled-components.
- **API:** Express com o SDK da Cryptum, na rede de testes Alfajores, da Celo.
- **Login:** criava uma carteira, que ganhava 10 TRAN (token próprio) e um NFT.
- **Eventos:** lista fixa no código, com preços em TRAN. O botão "Comprar" não fazia nada.
- **Carteira:** saldos e NFTs. A função de conectar carteira externa ficou vazia.

O servidor gerava a chave e o app a guardava sem proteção. Por isso o código serve de referência do produto, não de base.

## 2026: o recomeço

Em 27/12/2026 o projeto recomeçou do zero, no mesmo repositório: monorepo, com pagamento por Pix e a carteira
como app próprio. Do original ficou o nome. A carteira voltou para o mesmo
app, e a marca foi refeita: logo, cores e fonte.
