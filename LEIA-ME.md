# Estoque e Vendas – Da Juh Confeitaria

Sistema de estoque, vendas e caixa que funciona no celular e no computador. Os dados ficam salvos num banco de dados da Vercel, então o que você lança num aparelho aparece em todos.

## Arquivos

- `index.html` – a tela do sistema
- `api/estoque.js` – o "servidor" que lê e grava os dados
- `lib/regras.js` – as regras do sistema (vendas, caixa, folgas…)
- `cardapio.html` – o Cardápio Digital que o cliente abre
- `api/pedido.js` – recebe os pedidos dos clientes (sem senha, só cria encomendas)
- `lib/cardapio.js` – itens, preços e regras do cardápio
- `lib/db.js` – acesso ao banco de dados
- `vercel.json` – faz o endereço /cardapio funcionar
- `lib/seed.js` – os 56 produtos do cardápio, carregados no primeiro acesso
- `package.json` – configuração do projeto

## Como publicar na Vercel (uma vez só)

1. **Suba os arquivos para o GitHub.** Crie um repositório novo e envie esta pasta inteira (pode arrastar os arquivos em "Add file → Upload files").
2. **Crie o projeto na Vercel.** Em vercel.com, clique em *Add New → Project*, escolha o repositório e clique em *Deploy*. Não precisa mudar nenhuma configuração.
3. **Ligue o banco de dados.** No projeto, abra a aba *Storage*, clique em *Create Database*, escolha **Upstash → Redis** (tem plano gratuito), crie e conecte ao projeto. A Vercel adiciona sozinha as chaves de acesso.
4. **Crie a senha.** Em *Settings → Environment Variables*, adicione:
   - Nome: `SENHA`
   - Valor: a senha que você quer usar para entrar no sistema
5. **Publique de novo.** Na aba *Deployments*, clique nos três pontinhos do último deploy → *Redeploy*. Pronto!

Abra o endereço do site (algo como `seu-projeto.vercel.app`), digite a senha e comece a usar.

**Dica:** no celular, abra o site e use "Adicionar à tela de início" para ele virar um ícone igual a um aplicativo.

## Como usar

- **Cardápio Digital (para os clientes):** o link é `seu-site.vercel.app/cardapio` (aparece na página Cardápio Digital do sistema, com botões para copiar e enviar). O cliente informa (todos obrigatórios) data da festa, horário e local de retirada (Loja ou Produção), tema, nome e idade da criança, nome do cliente, telefone e bairro, monta o pedido por categoria (Bolo, Doces tradicionais, Doces gourmet, Brownie, Cupcake, Bem casado, Kit Festa) e envia. O pedido fica salvo com número no formato ano + sequência (202601, 202602…), o cliente vê na tela que o pedido foi concluído e será conferido, e o WhatsApp abre com uma mensagem curta para a loja (número do pedido e nome; com ⚠️ **Possui valores a confirmar** quando for o caso). Recheios especiais aparecem como **⚠️ a consultar** para o cliente; no sistema, como **💲 Valor a combinar**.
- **Encomendas agendadas (no sistema):** no topo, o mês (com setas ‹ › para trocar) mostrando em quais dias tem pedido **agendado** e quantos; tocar no dia mostra só as encomendas dele. Cartões de Previsto e Realizado do mês. Botões das etapas com a quantidade de pedidos em cada uma, na ordem do processo: **A conferir** (pedido acabou de chegar; a produção confere e, se tiver dúvida, liga para o cliente) → **Pendente** (conferido, esperando a entrada) → **Agendado** (entrada paga) → **Cancelado** / **Entregue**. Cada encomenda tem uma caixinha de etapa: ao trocar, ela muda de grupo sozinha. Toque na encomenda para abrir a página do pedido: etapas, itens por categoria, valor combinado, **Entrada paga** com o valor (o sistema calcula quanto falta pagar), cancelamento com motivo (não pagou no tempo hábil, cliente solicitou ou outro), anotação, WhatsApp do cliente e histórico. O botão **+ Nova encomenda** abre o mesmo cardápio para a Juliana lançar um pedido.
- **Faturamento das encomendas (pelo dia em que o dinheiro entrou):** a **entrada** conta no dia em que foi paga e o **restante** conta no dia em que você marca **✅ Pedido pago** na página do pedido (ou, se não marcar, no dia da entrega) (se ainda tiver valor a combinar, o sistema pede o valor final ao entregar). Na página Cardápio Digital, **Realizado** = o que já foi recebido no mês e **Previsto** = o que ainda falta receber das encomendas do mês. Encomendas canceladas não entram, com o valor combinado e a forma de pagamento escolhida.
- **🧾 Relatório do dia** (botão na página Cardápio Digital): calendário do mês com os dias que têm encomenda em negrito; toque no dia para ver as encomendas da mais cedo para a mais tarde, com o resumo de produção (bolos, doces por sabor, cupcakes…) e os valores. Botão **🎫 Tickets de produção**: um ticket simples por pedido (sem preços), em ordem de horário, para imprimir e entregar à produção. Botão **Imprimir**.
- Preços e sabores do cardápio ficam em `lib/cardapio.js`. O número do WhatsApp da Juliana também (`WHATSAPP_JULIANA`).
- **Menu (página inicial):** ao entrar aparece o menu. No computador, o logo da Da Juh no centro com os botões em volta; no celular, botões grandes em grade. Em todas as páginas, o botão **☰ Menu** no topo volta para ele.
- **Consolidado:** painel de faturamento com filtros de ano e mês (pode marcar vários meses): faturamento, vendas, ticket médio, itens, canceladas, evolução mês a mês, participação por categoria, faturamento por produto, formas de pagamento e Top 3.
- **Vendas:** abra o caixa informando o troco inicial. Toque nos produtos para montar a venda, escolha a forma de pagamento (Dinheiro, Pix, Débito, Crédito ou Outro) e confirme. No dinheiro, o sistema calcula o troco. Cada venda já dá baixa no estoque. No fim do dia, toque em **Fechar caixa** e informe quanto dinheiro tem na gaveta: o sistema mostra se sobrou ou faltou.
- **Folga:** com o caixa fechado, toque em "Hoje não vou abrir · marcar folga". Também dá para marcar qualquer dia pela aba Fechamento (visão Dia ou pelo calendário do mês).
- **Estoque:** veja tudo por categoria. **+** dá entrada de 1 unidade; **−** abre a saída com motivo.
- **Movimentar:** entradas (produção/compra), saídas com motivo (**Venda, Perda, Consumo, Outro**) e **Contagem**, mais o histórico.
- **Fechamento:** relatório do **dia, semana (segunda a domingo) ou mês**: vendas efetivadas e canceladas (com a lista de cada uma), faturamento e comparação com o período anterior, vendas por forma de pagamento e por categoria, mais vendidos, perdas, caixas do período e estoque por produto. No mês aparece um calendário com o faturamento de cada dia e as folgas. Dá para imprimir/salvar em PDF ou baixar para o Excel.
- **Produtos:** cadastre, edite ou exclua produtos, com preço, estoque inicial e estoque mínimo.
- **Cópia de segurança** (botão ⚙️ Configurações, no topo): **Baixar cópia completa** salva um arquivo `.json` com tudo. **Restaurar cópia** volta o sistema para o que está no arquivo (substitui tudo). Recomendado: baixar uma cópia por semana e guardar no Google Drive.

## Para mudar o visual

No começo do `index.html` ficam as cores (`--vermelho`, `--rosa`, etc.). Os textos das telas ficam no meio do arquivo, cada aba marcada com um comentário `ABA VENDAS`, `ABA ESTOQUE`, etc. Se mudar alguma regra (bloco REGRAS dentro do `index.html`), faça a mesma mudança em `lib/regras.js`, que é o que o servidor usa.

## Observações

- Quem não tiver a senha não consegue ver nem alterar nada.
- O sistema se atualiza sozinho a cada 30 segundos e sempre que você volta para a tela, para mostrar o que foi lançado em outro aparelho.
- O preço do **Caseirinho** está vazio. Preencha em *Produtos*.
