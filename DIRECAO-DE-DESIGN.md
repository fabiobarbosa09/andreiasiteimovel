# Direcao de Design e Referencias

Este app foi estruturado com base em 3 frentes:

- briefing funcional da Andreia
- skills locais do repositorio
- referencias externas de produto, PWA e UX/UI

## 1. Direcao visual escolhida

Escolhi uma direcao de **luxury real estate mobile app** com:

- glassmorphism controlado, sem exagero de transparencia
- tipografia mais editorial para valor percebido
- cards grandes com atmosfera de portfolio
- fundo escuro com profundidade, brilho frio e acento quente
- CTA dourado para destacar decisao

Objetivo da linguagem:

- parecer premium sem ficar pesado
- transmitir organizacao, confianca e sofisticacao
- funcionar bem em tela mobile e como PWA instalavel

## 2. Skills locais aplicadas

Base principal usada do repositorio:

- `skills\\interaction-design\\frontend-design.md`
- `skills\\interaction-design\\interaction-design.md`
- `skills\\progressive blur\\progressive blur.md`
- `skills\\css-border-gradient\\css-border-gradient.md`
- `skills\\review-ui\\review-ui.md`

Como apliquei:

- `frontend-design`: direcao visual premium, tipografia diferenciada, atmosfera mais marcante
- `interaction-design`: entrada suave, hierarquia de estados e foco em feedback claro
- `progressive blur`: blur em camadas para topo e base da interface
- `css-border-gradient`: bordas refinadas nos paines glass
- `review-ui`: base para validacao posterior de acessibilidade e consistencia

## 3. Referencias externas usadas

### PWA e instalacao

`web.dev`

- Referencia: [Installation | web.dev](https://web.dev/learn/pwa/installation)
- Base usada:
  - instalacao sem pacote de loja
  - comportamento diferente entre Android e iPhone
  - necessidade de manifest, icone e experiencia standalone

`web.dev`

- Referencia: [Installation prompt | web.dev](https://web.dev/learn/pwa/installation-prompt)
- Base usada:
  - importancia de orientar o usuario no momento de instalar
  - uso de descricoes e contexto visual para melhorar adesao

### Real estate UX

`Collin Hadley`

- Referencia: [Luxury Real Estate App](https://www.collinhadley.com/new-luxury-real-estate-app)
- Base usada:
  - app de luxo com multiplos tipos de usuario
  - organizacao da jornada em etapas claras
  - sensacao high-touch em vez de simples listagem de imoveis

`QuintoAndar`

- Referencia: [Agendamento de visitas](https://www.quintoandar.com.br/ajuda/artigo/tudo-que-voce-precisa-saber-sobre-visitas-2wPr1yTvmZG0PXssiytZhU)
- Base usada:
  - selecao objetiva de data e horario
  - foco no agendamento rapido pelo app
  - entendimento de como o usuario espera marcar visita

`QuintoAndar`

- Referencia: [Como atualizar condicoes e regras de entrada para as visitas no imovel](https://www.quintoandar.com.br/ajuda/artigo/como-atualizar-condicoes-e-regras-de-entrada-para-as-visitas-no-imovel-ieaqhVnO2AuHLbsrnIMQE)
- Base usada:
  - papel do proprietario no fluxo
  - necessidade de considerar disponibilidade, acesso e regras do imovel

### Glassmorphism com acessibilidade

`Interaction Design Foundation`

- Referencia: [What Is Glassmorphism?](https://www.interaction-design.org/literature/topics/glassmorphism)
- Base usada:
  - contraste alto para texto
  - uso do efeito como profundidade e nao como ruido visual

`New Target`

- Referencia: [Glassmorphism with Website Accessibility in Mind](https://www.newtarget.com/web-insights-blog/glassmorphism/)
- Base usada:
  - moderacao de transparencia
  - bordas sutis
  - tipografia forte sobre paineis translucidos

## 4. Decisoes praticas tomadas no app

- manter o vidro como camada estrutural e nao como estilo dominante em tudo
- usar paineis escuros com blur para preservar legibilidade
- combinar serif elegante no destaque com sans limpa na operacao
- priorizar cards de imovel largos e leitura de status muito clara
- manter o fluxo de agenda simples e direto no MVP
- tratar instalacao do PWA como parte da experiencia, nao como detalhe tecnico

## 5. Resultado esperado

Com essa base, o app fica mais proximo de:

- um produto imobiliario premium
- um painel operacional mobile-first
- um PWA com identidade propria

E menos proximo de:

- um portal genrico de anuncios
- um dashboard frio de CRM
- uma interface tech sem contexto imobiliario
