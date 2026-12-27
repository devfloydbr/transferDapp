# Pagamentos

Levantamento de 27/12/2026, em grande parte com páginas dos próprios fornecedores. Confirme com cada um antes de decidir.

## Fluxo pretendido

1. A pessoa escolhe quanto adicionar e paga um Pix.
2. O parceiro recebe o Pix e envia a stablecoin para a carteira dela.
3. Ela compra o ingresso e recebe o NFT.
4. Para sacar, o parceiro recebe a stablecoin e devolve um Pix.

## Parceiros

| Parceiro | O que encontramos |
|---|---|
| [Pods](https://docs.pods.finance/guides/ramp/quotes) | Pix ↔ BRLA na Polygon, Pix ↔ USDC na Base; diz não somar margem nas rotas da Avenia |
| Avenia | Empresa do BRLA; tarifa por contrato |
| [Lumx](https://lumx.io/blog-posts/how-to-fund-a-stablecoin-on-ramp) | Pix → USDC na Polygon ou na Base |

Falta saber preço, volume mínimo, exigência de CNPJ e se atendem um projeto neste estágio.

## Regras

- As resoluções 519, 520 e 521 do Banco Central valem desde fevereiro de 2026. Comprar, vender ou trocar stablecoin por meio
  de prestadoras conta como operação de câmbio, e a prestadora precisa de autorização.
- Transferir para carteira própria continua permitido, com identificação do dono pela prestadora.
- Quem converte Pix passa por verificação de identidade, feita com o parceiro.

Isto não é orientação jurídica. Consulte um advogado antes de operar com dinheiro real.

Fontes: [Machado Meyer](https://www.machadomeyer.com.br/inteligencia-juridica/bancario-seguros-e-financeiro/bcb-regulamenta-o-mercado-de-ativos-virtuais-no-brasil),
[resumo de nov/2026](https://achivx.org/pt-br/regulation/brazil/).

## Limites do projeto

- Não receber Pix para converter por conta própria.
- Não guardar chave nem saldo de usuário.
- A stablecoin depende da reserva do emissor: não a apresente como dinheiro em banco.

## Custos

- Protótipo em rede de testes: zero.
- Piloto com 1.000 ingressos: cerca de R$ 10 em taxas de rede, fora a tarifa do parceiro.
- Google Play: US$ 25, uma vez. Apple: US$ 99 por ano. Confira antes de pagar.
- Antes de crescer: auditoria do contrato e advogado.
