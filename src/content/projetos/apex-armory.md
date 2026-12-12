---
titulo: APEX ARMORY
resumo: Site, área do cliente e sistema de gestão de uma oficina de airsoft, no ar com domínio próprio.
descricao: Feito sob medida para a oficina APEX ARMORY (antes RZ Airsoft). Um servidor só cuida do site público, da área onde o cliente acompanha o serviço e agenda, e do painel com ordens de serviço, agenda e relatórios técnicos.
destaques:
  - Cliente agenda pelo site e acompanha cada serviço com fotos e orçamento
  - Quadro da bancada para arrastar cada ordem de serviço
  - Agenda por dias abertos, com a duração de cada serviço
  - Relatório técnico em PDF com fotos e FPS antes e depois
stack: [Python, JavaScript, SQLite, PWA]
plataforma: Web
data: 2026-12-10
ordem: 4
cor: '#c9a46a'
capa: ../../assets/projetos/apex-armory/site.jpg
video:
  src: /videos/apex-armory.mp4
  poster: /videos/apex-armory.webp
  largura: 1280
  altura: 800
galeria:
  - src: ../../assets/projetos/apex-armory/site.jpg
    legenda: Página inicial do site, com a nova identidade visual
  - src: ../../assets/projetos/apex-armory/conta.webp
    legenda: Área do cliente com o andamento dos serviços e os agendamentos
  - src: ../../assets/projetos/apex-armory/conta-os.webp
    legenda: Serviço visto pelo cliente, com valores e relatório técnico
  - src: ../../assets/projetos/apex-armory/agendar.webp
    legenda: Agendamento pelo site, com o equipamento e os serviços
  - src: ../../assets/projetos/apex-armory/pecas.jpg
    legenda: Peças à venda em cada serviço, com pedido pelo WhatsApp
  - src: ../../assets/projetos/apex-armory/painel.png
    legenda: Painel da oficina com faturamento, bancada e próximos atendimentos
  - src: ../../assets/projetos/apex-armory/quadro.png
    legenda: Quadro da bancada, com as ordens de serviço por etapa
  - src: ../../assets/projetos/apex-armory/os.png
    legenda: Ordem de serviço com equipamento, itens e o que o cliente vê
  - src: ../../assets/projetos/apex-armory/agenda.png
    legenda: Agenda do mês com os pedidos do site para confirmar
links:
  - rotulo: Ver o site
    url: https://www.apexarmory.com.br
---

Sistema feito sob medida para a oficina APEX ARMORY, que antes se chamava RZ Airsoft. Ganhou nova identidade visual, um site público, uma área para os clientes e domínio próprio: **[www.apexarmory.com.br](https://www.apexarmory.com.br)**.

> Software proprietário, com código privado. As imagens desta página usam dados fictícios.

## Para os clientes

- **Site:** serviços, preços, consultoria, como funciona e contato, tudo vindo do que a oficina cadastra no painel.
- **Agendamento:** o cliente escolhe o serviço e o dia de levar o equipamento, só nos dias que a oficina abriu. A agenda soma a duração de cada serviço e mostra a previsão de pronto.
- **Minha conta:** andamento de cada serviço, orçamento para aprovar, atualizações com fotos, relatório técnico quando fica pronto, equipamentos e agendamentos.
- **Peças à venda:** cada serviço pode mostrar peças com foto e preço, com pedido direto pelo WhatsApp.

## Para a oficina

- **Painel:** faturamento do mês e dos últimos 12 meses, valores a receber, OS em aberto e próximos atendimentos.
- **Ordens de serviço:** lista com busca e filtros, ou **quadro** da bancada para arrastar a OS entre *Na fila → Na bancada → Aguardando peças → Pronto → Entregue*.
- **Detalhe da OS:** equipamento escolhido pela foto, serviços e peças do catálogo, FPS antes e depois com joules calculados, pagamento, garantia e o que aparece para o cliente.
- **Agenda:** pedidos do site para confirmar e o mês inteiro, com cada serviço em todos os dias que ocupa.
- **Relatório técnico, clientes, catálogo e banner para Instagram e WhatsApp.**

## Detalhes técnicos

- Servidor em Python só com a biblioteca padrão, banco SQLite e front em JavaScript com módulos nativos, sem etapa de build.
- No ar num servidor Ubuntu com nginx, HTTPS e domínio próprio. E-mail de nova senha pela Resend.
- Segurança: três níveis de acesso conferidos no servidor, código do aplicativo autenticador (2FA) na oficina, bloqueio por tentativas e convites de uso único para os clientes.
- Edição simultânea em dois aparelhos e funcionamento offline no painel, com as alterações enviadas quando a conexão volta.
- Backups automáticos e backup completo em `.zip`.
