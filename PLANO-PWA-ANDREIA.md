# Plano de Produto e Execucao - Link House PWA

Baseado em `F:\backup\Downloads\BRIEFING-WIREFRAME-FABIO.md`

## 1. Resumo executivo

A Andreia precisa de um app de celular sem depender de App Store ou Play Store. A melhor forma para o MVP e um **PWA (Progressive Web App)**, ou seja, um app web instalavel pelo navegador com icone na tela inicial do celular.

Objetivo do produto:

- Centralizar o fluxo de visitas imobiliarias.
- Dar mais controle para a corretora sobre imoveis, agenda e retorno das visitas.
- Envolver o proprietario na confirmacao da visita sem friccao.
- Coletar feedback do visitante e transformar isso em diagnostico acionavel.

Proposta de valor:

- Para a corretora: menos conversa solta no WhatsApp e mais operacao organizada.
- Para o proprietario: aprovacao rapida e visibilidade do andamento.
- Para o visitante: feedback simples, rapido e sem login.

## 2. Nome e posicionamento sugeridos

Nome interno sugerido do produto:

- `Link House Visitas`

Posicionamento:

- "O app instalavel da Link House para organizar visitas, aprovacoes e feedbacks de imoveis."

## 3. Decisao principal de produto

### Formato recomendado

Construir como **PWA instalavel**.

Como isso funciona na pratica:

- O usuario acessa uma URL.
- Pode instalar o app na tela inicial do celular.
- O app abre em modo parecido com nativo, com icone proprio.
- Nao exige publicacao inicial em App Store nem Play Store.

Por que faz sentido aqui:

- Menor custo e menor tempo para lancar.
- Uma base unica para iPhone, Android e desktop.
- Atualizacao imediata sem depender de aprovacao de lojas.
- Facilita testar o MVP com a Andreia e ajustar rapido.

Limitacoes que precisamos assumir desde o inicio:

- Recursos como push web variam por navegador e dispositivo.
- O fluxo principal deve funcionar mesmo sem push.
- No MVP, notificacao critica deve ter fallback por WhatsApp, SMS ou email.

## 4. Problema que o app resolve

Hoje o fluxo de visitas normalmente se espalha entre:

- WhatsApp
- agenda manual
- confirmacao com proprietario
- retorno verbal dos visitantes
- pouca consolidacao de aprendizado sobre o imovel

O app entra para organizar 3 momentos centrais:

1. Antes da visita: cadastro do imovel e agendamento.
2. Durante a operacao: confirmacao com proprietario e acompanhamento do status.
3. Depois da visita: questionario e relatorio diagnostico.

## 5. Perfis do sistema

### Corretora

Usuario principal do MVP.

Responsabilidades:

- cadastrar imoveis
- visualizar agenda
- agendar visitas
- acompanhar status
- consultar historico
- analisar relatorios

### Proprietario

Usuario secundario, mas essencial para validar o agendamento.

Responsabilidades:

- visualizar solicitacao de visita
- aceitar data
- sugerir nova data
- consultar relatorio simplificado do imovel

### Visitante

Nao precisa ter conta.

Responsabilidades:

- responder questionario pos-visita por link

## 6. Escopo recomendado do MVP real

O briefing lista 22 telas. Para nao transformar o MVP em um projeto grande demais, a recomendacao e separar em camadas.

### MVP Fase 1 - Operacao da corretora

Entram:

- Login
- Dashboard corretora
- Lista de imoveis
- Cadastro de imovel
- Detalhe do imovel
- Agendar visita

Objetivo:

- A Andreia consegue usar o produto no dia a dia para controlar os imoveis e marcar visitas.

### MVP Fase 2 - Confirmacao com proprietario

Entram:

- Login simplificado do proprietario
- Dashboard proprietario
- Notificacao de agendamento
- Aceitar ou sugerir nova data

Objetivo:

- Tirar a confirmacao de visita do fluxo manual.

### MVP Fase 3 - Feedback do visitante

Entram:

- Questionario pos-visita
- Confirmacao de envio

Objetivo:

- Comecar a gerar inteligencia sobre o imovel com base nas visitas.

### MVP Fase 4 - Consolidacao e refinamento

Entram:

- Historico de visitas
- Relatorio diagnostico
- Perfil e configuracoes
- Estados vazios
- Galeria full screen
- Push notifications, se viavel no piloto

Objetivo:

- Melhorar retencao, clareza operacional e apresentacao dos dados.

## 7. Corte de escopo para o primeiro release

Para colocar algo no ar rapido, o primeiro release instalado no celular pode focar em:

- login da corretora
- dashboard basico
- CRUD de imoveis
- cadastro de proprietario dentro do imovel
- agendamento de visita
- envio de link de aprovacao para proprietario
- confirmacao ou sugestao de nova data
- questionario do visitante via link
- relatorio simples por imovel

Ficam fora do primeiro release:

- onboarding completo da corretora
- push notification nativa como dependencia critica
- multi-corretor
- IA no relatorio
- automacoes avancadas com Respond.io

## 8. Fluxo macro do produto

### Fluxo 1 - Corretora

- Faz login
- Cadastra imovel
- Vincula proprietario
- Agenda visita
- Acompanha resposta do proprietario
- Envia ou compartilha link do questionario para visitante
- Consulta historico e relatorio

### Fluxo 2 - Proprietario

- Recebe link
- Entra com acesso simplificado
- Visualiza detalhes da visita
- Aceita ou sugere nova data

### Fluxo 3 - Visitante

- Recebe link por WhatsApp ou SMS
- Responde questionario sem login
- Finaliza

## 9. Funcionalidades principais por modulo

### Modulo 1 - Autenticacao

- Corretora com email e senha
- Proprietario com magic link ou OTP
- Visitante com link assinado sem login

### Modulo 2 - Imoveis

- cadastro
- edicao
- fotos
- status do imovel
- vinculo com proprietario

### Modulo 3 - Visitas

- criar visita
- escolher data e horario
- registrar visitante
- atualizar status: pendente, confirmada, realizada, cancelada

### Modulo 4 - Confirmacao do proprietario

- aceitar visita
- recusar implicitamente sugerindo nova data
- registrar resposta e notificar corretora

### Modulo 5 - Questionario pos-visita

- experiencia tipo Typeform
- uma pergunta por etapa
- barra de progresso
- envio simples

### Modulo 6 - Relatorio

- consolidado por imovel
- media das notas
- distribuicao de interesse
- comentarios anonimizados
- pontos fortes e oportunidades

### Modulo 7 - Notificacoes

- MVP: email + WhatsApp/SMS manual ou semiautomatico
- Fase seguinte: push web para quem instalar o app e conceder permissao

## 10. Recomendacao de arquitetura tecnica

Esta recomendacao e uma inferencia tecnica minha para acelerar o MVP com baixo custo de operacao.

### Stack sugerida

- Frontend: `Next.js` com `TypeScript`
- UI: `Tailwind CSS` ou design tokens proprios com CSS modular
- Backend e banco: `Supabase`
- Banco de dados: `Postgres` via Supabase
- Autenticacao: `Supabase Auth`
- Armazenamento de fotos: `Supabase Storage`
- Hospedagem do frontend: `Vercel`
- Analytics inicial: eventos internos + ferramenta simples na fase 2

### Por que essa stack

- Next.js acelera a construcao do app web e do frontend mobile-first.
- Supabase resolve banco, auth e storage no mesmo lugar.
- A combinacao reduz setup, custo inicial e tempo de entrega.
- Facilita sair de prototipo para MVP real sem reescrever tudo.

### Camadas do sistema

#### Frontend PWA

- telas mobile-first
- manifest do app
- service worker
- cache de assets essenciais
- install prompt

#### Backend

- regras de negocio
- validacao de acesso por perfil
- geracao de links seguros
- processamento do questionario
- geracao de metricas simples do relatorio

#### Banco

- usuarios
- imoveis
- visitas
- respostas do questionario
- relatorios
- notificacoes

## 11. Requisitos tecnicos do PWA

Para o app realmente funcionar como instalavel:

- dominio com HTTPS
- arquivo `manifest.webmanifest`
- icones do app
- service worker registrado
- layout mobile-first
- pagina inicial rapida
- modo standalone no manifest

Escopo offline recomendado para o MVP:

- cache do shell da aplicacao
- telas principais e assets
- ultima visao recente de alguns dados

O que nao precisa ficar offline no MVP:

- envio de formularios
- sincronizacao de agenda
- upload de fotos

## 12. Modelo de dados inicial

### Tabelas principais

`users`

- id
- role (`broker`, `owner`, `admin`)
- email
- phone
- status

`broker_profiles`

- user_id
- name
- creci
- avatar_url
- city
- neighborhoods

`owner_profiles`

- user_id
- name
- phone
- preferred_contact

`properties`

- id
- broker_id
- owner_id
- type
- address
- neighborhood
- city
- price
- condo_fee
- bedrooms
- bathrooms
- parking_spots
- area_m2
- status
- notes

`property_photos`

- id
- property_id
- file_path
- sort_order

`visits`

- id
- property_id
- broker_id
- owner_id
- visitor_name
- visitor_phone
- visitor_email
- requested_at
- scheduled_for
- status
- confirmation_deadline

`visit_alternative_slots`

- id
- visit_id
- suggested_by
- suggested_for

`visit_feedback`

- id
- visit_id
- finishing_score
- location_score
- condo_fee_perception
- cost_benefit_score
- space_fit
- purchase_intent
- wants_other_properties
- comments

`property_reports`

- id
- property_id
- total_visits
- avg_interest
- avg_cost_benefit
- strengths_json
- opportunities_json
- generated_at

`notifications`

- id
- user_id
- type
- channel
- status
- payload_json
- sent_at

## 13. Regras de acesso

### Corretora

- ve e edita apenas seus imoveis
- cria visitas
- acessa relatorios dos seus imoveis

### Proprietario

- ve apenas imoveis vinculados ao seu perfil
- responde apenas visitas relacionadas aos seus imoveis

### Visitante

- acessa apenas o questionario vinculado ao token da visita
- nao autentica no sistema

## 14. UX e interface

Seguir o briefing como base visual:

- frame mobile de `390x844`
- cards e CTA full-width no rodape
- skeleton screens
- validacao inline
- calendario visual
- componentes reutilizaveis

Design system inicial:

- `AppHeader`
- `BottomNav`
- `PropertyCard`
- `VisitCard`
- `Badge`
- `Pill`
- `FabButton`
- `StarsInput`
- `EmptyState`
- `StickyFooterActions`

## 15. Roadmap de execucao recomendado

### Sprint 0 - Descoberta e base

Entregas:

- definir escopo final do MVP
- mapear rotas
- definir banco inicial
- criar identidade visual do app
- iniciar repositorio
- configurar Next.js, Supabase e deploy base

### Sprint 1 - Shell do app e autenticacao

Entregas:

- login corretora
- layout base
- navegacao principal
- dashboard inicial com dados mockados
- configuracao PWA inicial

### Sprint 2 - Cadastro e gestao de imoveis

Entregas:

- lista de imoveis
- cadastro de imovel
- upload de fotos
- detalhe do imovel

### Sprint 3 - Agendamento de visitas

Entregas:

- formulario de agendamento
- cadastro do visitante
- status da visita
- historico inicial

### Sprint 4 - Fluxo do proprietario

Entregas:

- login simplificado do proprietario
- tela de notificacao
- aceitar visita
- sugerir nova data
- retorno do status para corretora

### Sprint 5 - Questionario e relatorio

Entregas:

- questionario pos-visita
- confirmacao de envio
- relatorio simples por imovel

### Sprint 6 - Polimento e piloto

Entregas:

- estados vazios
- loading states
- revisao mobile
- correcao de bugs
- install flow do PWA
- testes com Andreia em iPhone e Android

## 16. Backlog tecnico inicial

### Fundacao

- criar monorepo simples ou app unico
- configurar lint, format e tipos
- definir variaveis de ambiente
- criar design tokens
- configurar auth guards

### Banco

- modelar schema
- criar politicas de seguranca
- buckets de imagens
- seeds para ambiente de teste

### Frontend

- criar app shell
- criar componentes base
- criar telas por ordem do roadmap
- integrar formularios e validacoes

### PWA

- criar manifest
- configurar icones
- registrar service worker
- estrategia de cache
- CTA de instalacao

### Integracoes

- email transacional
- links de acesso
- opcional: provedor SMS/WhatsApp na fase 2

## 17. Criterios de aceite do MVP

O MVP pode ser considerado pronto quando:

- a Andreia consegue instalar o app no celular a partir da URL
- consegue fazer login
- consegue cadastrar um imovel com fotos
- consegue agendar uma visita
- o proprietario recebe e responde ao pedido
- a corretora visualiza o status atualizado
- o visitante responde ao questionario por link
- o sistema gera um relatorio simples com medias e comentarios

## 18. Riscos e mitigacoes

### Risco 1 - Escopo grande demais

Mitigacao:

- reduzir o primeiro release para o fluxo fim a fim minimo

### Risco 2 - Dependencia de push web

Mitigacao:

- usar email, WhatsApp ou SMS como canal principal do MVP

### Risco 3 - Upload pesado de fotos

Mitigacao:

- limitar quantidade no MVP
- comprimir imagens no cliente
- usar storage com controle de tamanho

### Risco 4 - Complexidade de agenda

Mitigacao:

- trabalhar com agendamento simples por slot
- evitar sincronizacao com Google Calendar na primeira versao

### Risco 5 - Privacidade e LGPD

Mitigacao:

- armazenar apenas dados necessarios
- registrar consentimento implicito no questionario
- proteger acessos por perfil e links assinados

## 19. Metricas para validar o MVP

- numero de imoveis cadastrados
- numero de visitas agendadas
- taxa de resposta do proprietario
- taxa de conclusao do questionario
- tempo medio entre agendamento e confirmacao
- imoveis com maior intencao de compra

## 20. Proximos passos imediatos

Ordem recomendada para comecarmos:

1. Fechar o corte oficial do MVP.
2. Criar o mapa de rotas e os componentes base.
3. Subir a estrutura inicial do projeto em Next.js.
4. Modelar o banco no Supabase.
5. Implementar login e dashboard da corretora.
6. Entrar no CRUD de imoveis.
7. Implementar o fluxo fim a fim da primeira visita.

## 21. Decisao sugerida para iniciar sem travar

Se a ideia for comecar agora, a melhor decisao e:

- PWA instalavel
- foco primeiro na corretora
- proprietario com acesso simplificado por link
- visitante sem login
- notificacao principal por link/WhatsApp/email
- push como extra, nao como dependencia

## 22. Fontes consultadas para sustentar a recomendacao tecnica

Usei documentacao oficial para validar a escolha do formato PWA e a stack sugerida:

- MDN - Progressive Web Apps: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps
- MDN - What is a progressive web app?: https://developer.mozilla.org/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app
- web.dev - Installation: https://web.dev/learn/pwa/installation/
- MDN - Notifications API: https://developer.mozilla.org/docs/Web/API/Notifications_API
- Next.js Docs: https://nextjs.org/docs
- Supabase Docs: https://supabase.com/docs

## 23. Recomendacao final

O melhor caminho nao e tentar construir as 22 telas com profundidade total de uma vez. O caminho mais inteligente e colocar no ar um PWA com um fluxo completo e enxuto:

- corretora cadastra imovel
- agenda visita
- proprietario responde
- visitante avalia
- sistema devolve aprendizado

Se esse fluxo estiver redondo, o produto ja comeca a gerar valor real para a Andreia e vira base segura para as proximas fases.
