# Pagamentos

Levantamento de 27/12/2026, em grande parte com páginas dos próprios fornecedores. Confirme com cada um antes de decidir.

## Primeira versão: Pix nas duas pontas

**Venda**

1. A pessoa vê o preço em reais e paga um Pix.
2. Com o pagamento confirmado, o Transfer emite o NFT na carteira dela.
3. O organizador ou o artista recebe em reais, já sem a taxa do Transfer.

**Revenda**

1. O vendedor anuncia, e o NFT fica reservado no contrato.
2. O comprador paga um Pix.
3. Com o pagamento confirmado, o contrato entrega o NFT ao comprador.
4. O vendedor recebe um Pix, já sem as taxas.

Antes de usar dinheiro real, confirme com advogado o repasse entre pessoas e, com o provedor do Pix, se ele o permite.

## Depois: BRLA como opção

Para quem quiser guardar saldo na carteira ou trocar dinheiro e NFT na mesma operação do contrato. Um parceiro autorizado
converte Pix em BRLA e de volta, com verificação de identidade.

| Parceiro | O que encontramos |
|---|---|
| [Avenia](https://integration-guide.avenia.io/docs/Operations/combinations/) | Emissora do BRLA; documenta Pix ↔ BRLA na Celo. Primeira opção, a confirmar com ela |
| [Ripio](https://press.opera.com/2026/12/17/minipay-ripio/) | Faz Pix → USDT na Celo para a carteira MiniPay; falta confirmar moeda de real |
| [Pods](https://docs.pods.finance/guides/ramp/supported-routes) | Na Celo, só USDC; o BRLA dela não inclui essa rede |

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
