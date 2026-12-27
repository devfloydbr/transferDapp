# Produto

**Transfer** é um app só, com eventos, ingressos, álbum, marketplace e carteira. A pessoa encontra um evento, compra o ingresso, que é um
NFT, e guarda figurinhas e fotos autografadas no mesmo lugar.

O ingresso é a porta de entrada. O app acompanha a pessoa antes, durante e depois do evento: ela vai, cria uma foto, é
reconhecida pelo artista e guarda ou vende a obra.

**Problemas que ataca:** ingresso falso, cambista, taxa alta e revenda sem segurança.

## Princípios

- Quem compra não precisa entender de crypto. O app fala "ingresso" e "saldo em reais".
- O ingresso é da pessoa: a chave fica no aparelho dela, não conosco.
- Pagar e receber passa por Pix. Ver [payments.md](payments.md).
- Preço de ingresso, bar e marketplace aparece em reais. Moedinha não substitui o real.
- Dinheiro não compra raridade.

## O que existe

| Parte | Estado |
|---|---|
| App de eventos (`apps/mobile`) | Casca com as abas Eventos e Carteira, vazias |
| Carteira (`apps/wallet`) | Cria, importa, saldo, galeria e frase; falta enviar e testar em aparelho |
| App único | Decidido, ainda não feito: os dois apps acima serão unidos |
| API (`apps/api`) | Só a verificação de saúde |
| Contrato do ingresso | Testado e publicado na rede de testes; falta auditoria |
| Moedinhas, autógrafos, álbuns e marketplace | Só ideia, descrita abaixo |

## Visão do produto

Resultado do brainstorm de 27/12/2026. **Decidido pelo Floyd:**

- O público usa um app só, chamado Transfer. Ele também é a carteira, o álbum e o marketplace.
- O ingresso é um NFT e pode trazer brindes. Os ingressos são vendidos em lotes.
- Fabricar outras NFTs é pago, e pode haver mais de uma moedinha. O TRAN pode voltar, refeito do zero.
- O fã cria a NFT de uma foto e pede o autógrafo do artista, na hora ou depois. Há autógrafos grátis e pagos; paga quem
  cria a NFT.
- O artista pode desenhar a assinatura uma vez, salvar e reaproveitar.
- Cada evento pode ter o "Pôster da Noite", a foto escolhida pelo artista.
- O artista ganha em tudo que é vendido com a imagem ou a assinatura dele. Para isso, precisa estar cadastrado e com contrato;
  sem os dois, nada dele é vendido.

O restante, incluindo limites, preços e percentuais, é **proposta** para validar com artistas, organizadores e fãs.

### Ingresso e lotes

- O lote tem preço, quantidade e data-limite, e vira quando a quantidade ou o prazo acaba.
- Lote e número ficam gravados no ingresso, como "Lote 1, nº 37 de 200". Cada lote pode trazer brindes diferentes.
- O app mostra quantos ingressos do lote foram vendidos. O preço fica congelado durante a reserva, mesmo que o lote vire.
- A transferência é gratuita e só acontece pelo Transfer.
- O QR code da entrada muda a cada poucos segundos, para captura de tela não servir.
- Na revenda, o brinde não usado vai junto, o já retirado aparece como usado e as moedinhas ganhas ficam com quem ganhou.
- O ingresso trava na entrada e, depois do evento, vira lembrança colecionável.

### Duas moedinhas

| | Moedinha do evento | TRAN |
|---|---|---|
| Como consegue | QR codes no local e missões | Compra com Pix ou ganha em campanhas |
| Para que serve | Brindes, comida e bebida | Fabricar NFT, molduras e destaque |
| Transfere ou saca | Não | No começo, não |
| Validade | Só naquele evento | Todos os eventos |

Patrocinadores podem pagar os brindes.

### Bar

**Decidido pelo Floyd (AD-014):** tudo em reais, sem moeda própria, em três etapas.

1. **Pix por pedido** e fichas compradas antes do evento, retiradas no balcão.
2. **Saldo em reais**, separado das moedinhas ganhas e guardado pelo organizador ou por parceiro autorizado. A sobra é devolvida
   sem taxa.
3. **BRLA**, só se o saldo precisar circular entre eventos.

Regras propostas para o saldo: divisão automática entre bar, organizador e Transfer; crédito de patrocinador com destino e
validade; conta do grupo; envio a um amigo; devolução automática no fim. O dinheiro da própria pessoa não vence. Conta do grupo
e envio a um amigo precisam passar pelo advogado.

### Foto e autógrafo

1. O fã tira a foto pela câmera do app, que confere se ele entrou no evento, e cria a NFT. Uma por ingresso é grátis.
2. Marca um artista da programação e vê o preço. Para artista fora do app, envia um link de convite para o cadastro.
3. O artista aprova ou deixa passar. O pedido expira em 30 dias, e o fã não é avisado de recusa.
4. O artista assina, à mão ou com o traço salvo, e o fã vê uma prévia.
5. O fã tem 48 horas para pagar e receber a assinatura na NFT. Sem pagamento, ela é descartada. **Ninguém paga antes de o
   artista assinar** (decidido pelo Floyd).

Regras:

- O link só abre o pedido. Para assinar, é preciso uma conta de artista verificada.
- O traço salvo não vale como senha. Cada obra recebe a própria prova, feita com a chave do artista e confirmada por
  biometria; uma confirmação pode cobrir várias obras.
- A equipe pode separar as fotos, mas não aprovar no lugar do artista.
- A assinatura é um registro ligado à NFT e não altera a foto.
- Autógrafo grátis e pago têm o mesmo selo, e o artista escolhe sem ver destaque para quem paga mais.
- A obra só pode ser vendida depois de assinada. O artista pode marcar "não vender", e obra com dedicatória nunca é vendida.
- Começa só com foto. Vídeo com música envolve direitos de compositor e gravadora.

### Raridade

Na foto de fã não há sorteio: ela nasce comum e pode subir, nunca cair. Exemplo para 1.000 fotos:

| Nível | Como chega | Limite |
|---|---|---|
| Comum | Criada no evento | O restante |
| Incomum | Entre as mais votadas pelo público | 150 |
| Rara | Aprovada com o traço salvo | 50 |
| Épica | Assinada à mão | 9 |
| Lendária | Assinada ao vivo, com dedicatória | 1 |
| Lendária | **Pôster da Noite**: foto escolhida pelo artista e assinada à mão, sem dedicatória | 1 |

O Pôster da Noite pode ser vendido. Os limites são anunciados antes e não aumentam. Edição, lote do ingresso e momento do show
aparecem na NFT, sem mudar o nível.

As figurinhas não têm sorte: **missão cumprida, prêmio garantido** (decidido pelo Floyd). Cada missão mostra antes qual
figurinha dá, e as mais difíceis dão as mais raras. O estoque precisa cobrir todos que cumprirem.

### Álbum

**Decidido pelo Floyd:** haverá álbuns de NFTs, que valem mais quanto mais completos. O álbum pode ser de um show, de uma
turnê, de um ano da banda ou de um tema sem evento.

O restante é proposta:

- **Tipos:** oficial, publicado por artista, organizador ou marca com contrato; e pessoal, que o fã monta com o que já tem, sem
  selo oficial.
- **Progresso:** 25%, 50%, 75% e 100% liberam molduras e benefícios. O completo ganha um selo numerado, como "7º a completar".
- **Colar:** a figurinha colada fica presa ao álbum. Descolar é permitido, mas reduz o progresso.
- **Venda:** repetidas são vendidas ou trocadas soltas; o álbum pode ser vendido inteiro. O selo mostra quem completou.
- **Dá para completar:** peças únicas, como o Pôster da Noite, são figurinhas extras e não contam para os 100%.
- **Como conseguir:** missões, presença em shows, troca e compra da figurinha escolhida. Não há pacote surpresa pago.
- **Repetidas sem sorte:** cada portão, palco ou show dá uma figurinha diferente, o que incentiva a troca entre amigos.
- O app não promete valorização. O valor vem da dificuldade, dos benefícios e do interesse de outros fãs.
- Nome, marca e imagem de banda, clube ou competição só com licença.

### Partes do app

Marketplace e carteira dentro do app são decisão do Floyd; a divisão em abas é proposta:

| Aba | O que tem |
|---|---|
| **Eventos** | Descobrir e comprar |
| **Ingressos** | QR code da entrada; durante o evento, também bar, moedinhas, missões e câmera |
| **Álbum** | Figurinhas, fotos e autógrafos |
| **Mercado** | Comprar e vender figurinhas e fotos assinadas; revender ingresso |
| **Carteira** | Saldo, receber, enviar, endereço e frase de recuperação |

- Um app só não quer dizer código misturado: carteira, eventos e marketplace continuam em partes separadas, cada uma com a sua
  forma de ganhar dinheiro.
- Moedinhas e saldo de bar são registros comuns, fora da blockchain: o balcão precisa ser rápido, cancelar e devolver.
- Os álbuns oficiais são definidos na API: quais figurinhas existem, quem publicou e com que licença.

### Divisão do dinheiro

| | Autógrafo | Primeira venda da obra | Revendas |
|---|---|---|---|
| Quem vende | não se aplica | 70% (fã que criou) | 85% (dono atual) |
| Artista | 80% | 20% | 5% |
| Fã que criou | paga o autógrafo | incluído nos 70% | 5% |
| Transfer | 20% | 10% | 5% |

- As vendas são em reais. O percentual é aceito por fã e artista e fica travado na assinatura.
- Se o organizador participar, recebe da parte do Transfer.
- A divisão só é garantida dentro do nosso marketplace. Tarifas, impostos e preço mínimo ainda não entraram na conta.

### Outras ideias

- **Fusão:** juntar lembranças comuns e TRAN para criar uma rara.
- **Momento ao vivo:** NFT disponível só durante uma música.
- **Turma:** amigos somam missões e liberam um brinde coletivo.
- **Fidelidade:** quem foi a várias edições ganha pré-venda ou desconto.
- **Autógrafo:** edição limitada para os primeiros, assinatura da banda toda, etiqueta NFC em camiseta ou vinil e replay do
  traço sendo desenhado.

### Regras que afetam o produto

Pesquisa de 27/12/2026. Não é orientação jurídica.

**Ingressos.** O [Decreto 13.108/2026](http://lippert.com.br/pt-br/noticia/decreto-federal-no-13108-de-31082026) (cópia do texto
oficial) vale para eventos não esportivos e exige:

- transferência gratuita, só pela plataforma oficial, com autenticação das pessoas e histórico guardado por dois anos (arts. 17
  e 18). O ingresso NFT, portanto, não pode circular livremente fora do Transfer;
- preço congelado durante a reserva, mesmo que o lote vire (art. 13);
- preço total com taxas desde o início e critério das taxas documentado (arts. 4º e 7º);
- na revenda, preço de face informado, aviso quando for maior, canal de denúncia e medidas contra especulação (art. 5º);
- direito de arrependimento (art. 16) e devolução integral, com taxas, em cancelamento ou mudança relevante (art. 20);
- total de ingressos e de meia-entrada divulgado (art. 11).

**Demais pontos:**

| Tema | O que encontramos |
|---|---|
| Meia-entrada | A regra é 40% dos ingressos [de cada evento](https://legis.senado.leg.br/norma/414230/publicacao/15636654). Um Procon exigiu 40% por lote; aplicar por lote é o mais seguro |
| Moeda no evento | O TJSP [manteve multa](https://www.tjsp.jus.br/Noticias/Noticia?codigoNoticia=82381) por moeda fictícia como única opção e taxa de reembolso |
| Brindes | Sorteio, vale-brinde, concurso e prêmio aos primeiros [dependem de autorização](https://www.normaslegais.com.br/legislacao/portaria-seae-me-7638-2022.htm). Ela é por promoção, de até 12 meses, e não por evento; o pedido é feito entre 120 e 40 dias antes |
| TRAN | Pontos de fidelidade [ficam fora](https://www2.camara.leg.br/legin/fed/lei/2022/lei-14478-21-dezembro-2022-793516-publicacaooriginal-166582-pl.html) da definição de ativo virtual; token negociável e usado como pagamento pode entrar |
| Imagem do artista | Uso comercial sem autorização [gera indenização](https://scon.stj.jus.br/SCON/sumstj/toc.jsp?sumula=403.num.) mesmo sem prova de prejuízo |
| Dados pessoais | Não gravar nome, dedicatória ou foto na blockchain, só o código de verificação. O conteúdo fica fora e pode ser apagado |
| Água | Gratuita em eventos acima de mil pessoas, pelo Decreto 13.109/2026, [segundo um escritório](https://fasadv.com.br/pt/bra/publication/ingressos-eventos-e-meios-de-pagamento-o-que-os-decretos-13.108-e-13.109-exigem-de-quem-processa-a-transacao) |

**O que sobra para um advogado:**

- o contrato com o artista: imagem, revenda, exclusividade com gravadora ou empresário e "não vender";
- o enquadramento do TRAN comprado com Pix e de quem guarda o saldo de bar;
- confirmar que "missão cumprida, prêmio garantido" dispensa autorização;
- licença de marca e imagem para álbuns oficiais;
- impostos, notas fiscais e responsabilidade por foto alheia no marketplace.

## Ordem sugerida

1. **App único com a carteira:** unir os dois apps, rodar no Android, confirmar armazenamento seguro, bloqueio de captura e velocidade.
2. **Eventos:** criar evento, definir tipos de ingresso e listar no app. Não depende de blockchain.
3. **Ingresso NFT em testnet:** contrato, emissão e exibição na carteira.
4. **Compra e revenda simuladas**, com Pix simulado.
5. **Entrada no evento:** validar o ingresso na portaria.
6. **Moedinhas por QR code**, com brindes.
7. **Pix real**, consulta jurídica e piloto com um evento pequeno.
8. **Álbum**, com figurinhas de missões.
9. **Saldo de bar, revenda e marketplace**, nesta ordem.

O **protótipo do autógrafo** pode vir a qualquer momento, porque não depende de blockchain nem de Pix: abrir uma foto, assinar
à mão ou com o traço salvo, confirmar com biometria e ver o replay. Serve para descobrir se artistas querem usar.

A ordem é uma proposta. Cada funcionalidade começa por uma spec aprovada.

## Em aberto

- Quando a carteira é criada (no cadastro ou na primeira compra) e como lembrar a pessoa de guardar a frase.
- O que as lojas exigem de um app com carteira e venda de NFT. Conferir a regra atual antes de publicar.
- Se portaria, bar e organizador usam um painel web ou um modo dentro do app.
- Prazo e regras de devolução ao comprador. No contrato, a revenda já é limitada ao preço do lote.
- Se quem paga o Transfer é o organizador, com taxa por ingresso, além de patrocinadores e vendas.
- Quem pode vender NFTs no marketplace, além das obras assinadas.
- Quem guarda o saldo comprado para o bar. O projeto não guarda dinheiro de usuário ([payments.md](payments.md)), então
  seria o organizador ou um parceiro autorizado.
- Em evento com vários artistas, se o Pôster da Noite é um só ou um por artista.
- Quem cria eventos e como é aprovado.
- Se a troca de figurinhas entre fãs é gratuita e como fica o ganho do artista nela.
- Como a portaria valida sem sinal e impede o uso de captura de tela.
