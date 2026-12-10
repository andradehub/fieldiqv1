# Arquitetura e dados

## Arquitetura, linguagens e arquivos

```mermaid
flowchart LR
  T[Técnico e supervisor] --> I[Interface interna]
  A[Administrativo / RH] --> I
  C[Cliente] --> P[Portal do cliente]
  I --> API[API Node.js / Express]
  P --> API
  API --> DB[(PostgreSQL)]
  API --> R[Recuperação de casos por equipamento e texto]
  DB --> R
```

### Linguagens, formatos e bibliotecas

| Tecnologia | Onde é utilizada |
| --- | --- |
| JavaScript, módulos `.js`/`.mjs` | Interface, portal, API, autenticação, recorrências, persistência, scripts e testes. |
| HTML | `index.html` e `cliente.html`, com composição dinâmica das telas. |
| CSS | Cores, tipografia, componentes, layouts, formulários, celular/tablet e portal. |
| SQL / PostgreSQL | Tabelas, relacionamentos, índices, restrições, views, migrações e consultas parametrizadas. |
| Batch `.cmd` | Inicializador para Windows. |
| JSON | Dependências, configuração Vercel, dados fictícios e comunicação da API. |
| YAML | Docker Compose e workflows do GitHub Actions. |
| Markdown e Mermaid | Documentação, tabelas e diagrama de arquitetura. |
| CSV/TXT | Podem acompanhar chamados como anexos; não há leitura para importar cadastros e não são linguagens de programação. |
| PowerShell | Inicialização na rede local, configuração restrita de firewall e exemplos para Windows. |

Bibliotecas principais: Express, PGlite, `pg`, Chart.js, Lucide e Inter local. Verificação de interface: Playwright e axe. As versões instaláveis estão em [package.json](../package.json) e [package-lock.json](../package-lock.json). Licenças e avisos estão em [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md).

### Organização do repositório

```text
fieldiqv1/
├── server/                     API, autenticação, banco e regras de domínio
├── api/handler.js               Entrada para execução serverless
├── database/                   Migrações SQL 001 a 011
├── .github/                    Verificações automáticas e proposta de proteção de branches
├── fieldiqarchives/public/
│   ├── index.html              Área interna
│   ├── cliente.html            Portal do cliente
│   ├── assets/js/core/         Estado, API, formatação e catálogo de cargos
│   ├── assets/js/components/   Componentes de interface
│   ├── assets/js/views/        Telas internas
│   ├── assets/js/client-app.js Portal
│   ├── assets/css/             Estilos compartilhados e por área
├── scripts/                    Build, banco, verificação do repositório e configuração
├── test/                       Testes de regras, API e navegadores
├── docs/                       Pesquisas e detalhamento funcional
├── compose.yaml                PostgreSQL separado opcional
├── vercel.json                 Configuração de publicação
├── INICIAR-FIELDIQ.cmd          Inicializador Windows
├── INICIAR-FIELDIQ-REDE.cmd     Inicializador Windows para a rede local
├── CONTRIBUTING.md             Processo de alteração, commits e validação
├── CHANGELOG.md                Evolução e motivos das alterações
├── SECURITY.md                 Relato de falhas e cuidados de segurança
└── AGENTS.md                   Instruções de manutenção para agentes
```

`fieldiqarchives/public` contém o frontend atual, apesar do nome histórico da pasta. `public/` na raiz é uma **saída gerada pelo build**, ignorada no Git. Fontes, ícones, gráficos e licenças são copiados das dependências durante o build.

## Banco de dados e persistência

### PGlite local

O servidor usa **PostgreSQL compilado para WebAssembly, via PGlite**, persistido em `.fieldiq/data`. Não é armazenamento de chamados no navegador. É uma distribuição embutida, diferente de um serviço PostgreSQL convencional separado.

O diretório local deve ser aberto por um processo por vez. A trava `.fieldiq/data.lock` evita duas instâncias concorrentes; uma trava de processo já encerrado é verificada na inicialização.

### PostgreSQL convencional

Configure `DATABASE_URL` para usar o adaptador `pg`. O mesmo esquema é aplicado dentro de `fieldiq`. Pode ser um PostgreSQL próprio ou hospedado; não há dependência do SDK/Auth do Supabase.

No adaptador remoto, cada consulta isolada e cada conjunto de operações usam transação com `SET LOCAL search_path TO fieldiq, public`. Isso mantém o schema na mesma conexão durante a operação e permite o uso de poolers em modo transação, como o Neon, sem enviar `search_path` como parâmetro de abertura não suportado. Falhas executam rollback; conexões cujo rollback falhou são descartadas.

O [compose.yaml](../compose.yaml) oferece PostgreSQL 17 com volume persistente e porta restrita ao próprio computador:

```powershell
docker compose up -d
```

Configure o ambiente local demonstrativo:

```dotenv
DATABASE_URL=postgresql://fieldiq:fieldiq_local_tcc@127.0.0.1:5432/fieldiq
DEMO_MODE=1
DEMO_PASSWORD=tk2026
```

Encerre o servidor, execute `npm run db:init` e inicie novamente. O serviço separado pode ser consultado com psql, pgAdmin ou DBeaver. Trocar `DATABASE_URL` **não transfere automaticamente** o conteúdo do PGlite.

### Modelo de dados

As principais relações da operação são:

```mermaid
erDiagram
  ZONAS ||--o{ LOCAIS : organiza
  ZONAS o|--o{ PESSOAS : vincula
  LOCAIS ||--o{ ELEVADORES : possui
  ELEVADORES ||--o{ CHAMADOS : recebe
  PESSOAS o|--o{ CHAMADOS : responsavel
  CHAMADOS ||--o{ EQUIPE_CHAMADO : participantes
  PESSOAS ||--o{ EQUIPE_CHAMADO : integra
  CHAMADOS ||--o{ ATENDIMENTOS : periodos
  CHAMADOS ||--o{ HISTORICO_CHAMADOS : historico
  CHAMADOS ||--o{ ANEXOS_CHAMADOS : evidencias
  CHAMADOS ||--o{ PECAS_SOLICITADAS : itens
  CHAMADOS ||--o{ SUGESTOES_IA : recorrencias
  SUGESTOES_IA ||--o{ AVALIACOES_IA : avaliacoes
  PESSOAS ||--o{ CLIENTE_LOCAIS : representacao
  LOCAIS ||--o{ CLIENTE_LOCAIS : autoriza
  ELEVADORES ||--o{ SOLICITACOES_CLIENTES : solicitacoes
  PESSOAS ||--o{ NOTIFICACOES : destinatario
```

O diagrama destaca os vínculos principais. As chaves, restrições e demais relações estão nas [migrações SQL](../database).

| Grupo | Tabelas |
| --- | --- |
| Organização e patrimônio | `zonas`, `pessoas`, `locais`, `elevadores`. |
| Operação | `chamados`, `historico_chamados`, `equipe_chamado`, `atendimentos`, `pecas_solicitadas`. |
| Evidências | `anexos_chamados`. |
| Recorrências | `sugestoes_ia`, `avaliacoes_ia` — nomes históricos preservados. |
| Estruturas históricas sem função ativa | `importacoes`, `migracoes_legado`, `referencias_legado`: mantidas apenas por compatibilidade, fora do catálogo operacional. |
| Identidade/auditoria | `sessoes`, `auditoria_usuarios`. |
| Cliente | `cliente_locais`, `solicitacoes_clientes`, `lembretes_solicitacoes`. |
| Notificações | `notificacoes`, `inscricoes_push`, `entregas_push`; histórico individual e fila privada de entrega. |
| Demonstração | `inicializacoes_demo`, controle para não repetir a ampliação fictícia. |
| Controle de esquema | `schema_migrations`, criada pelo inicializador. |

As views `vw_chamados_metricas_base` e `vw_chamados_metricas` agregam identificação, SLA, tempos, anexos e participações. Chaves estrangeiras e restrições garantem vínculos e coerência de dados, incluindo solução/data para encerramento.

### Migrações de esquema

| Arquivo | Finalidade |
| --- | --- |
| [001-schema.sql](../database/001-schema.sql) | Estrutura inicial de organização, chamados, autenticação, importação e IA. |
| [002-operacao.sql](../database/002-operacao.sql) | Administrativo, contatos, auditoria, anexos, períodos de atendimento e migração de legado. |
| [003-equipes.sql](../database/003-equipes.sql) | Participantes e períodos simultâneos por técnico. |
| [004-clientes.sql](../database/004-clientes.sql) | Perfil Cliente, vínculos, solicitações e lembretes. |
| [005-responsabilidade.sql](../database/005-responsabilidade.sql) | Corrigir chamados Em andamento sem responsável, preservando histórico e prazos. |
| [006-prioridades-abc.sql](../database/006-prioridades-abc.sql) | Converter prioridades para A/B/C sem reiniciar SLA, períodos ou datas. |
| [007-notificacoes.sql](../database/007-notificacoes.sql) | Histórico individual, leitura e deduplicação de notificações. |
| [008-push.sql](../database/008-push.sql) | Inscrições por usuário/dispositivo e fila de entrega Web Push. |
| [009-demonstracao.sql](../database/009-demonstracao.sql) | Inicialização idempotente da base fictícia ampliada. |
| [010-portal-acompanhamento.sql](../database/010-portal-acompanhamento.sql) | Título e descrição revisados na triagem, separados do relato original e das notas internas. |
| [011-pecas-solicitadas.sql](../database/011-pecas-solicitadas.sql) | Itens, quantidades, autoria e horário das peças solicitadas. |

O inicializador aplica cada migração pendente uma vez, em transação. Alterações posteriores de esquema devem receber arquivo novo e entrada na lista do inicializador.

### Consulta, exportação e cópia de segurança

A tela Banco de dados expõe um catálogo limitado, sem SQL arbitrário ou dados de autenticação. Ela não expõe todas as tabelas internas. CPF e contatos não fazem parte da consulta operacional compartilhada nem da exportação de domínio.

O SQL exportado pela interface ou pelo comando contém o esquema e **dados de domínio selecionados**. Não inclui senhas, sessões, CPF, contatos, fotos de perfil, binários de anexos nem todos os dados do portal/auditoria/migração. **Não é um backup completo nem uma forma de restaurar acessos de usuários.**

Para uma cópia completa do modo local, encerre o servidor e preserve o diretório `.fieldiq/data`. Não copie/restaure uma base em uso. No PostgreSQL convencional, use as ferramentas de backup do próprio serviço e valide a restauração.

Atualizar código não exige apagar `.fieldiq/data`. Esse diretório e suas cópias podem conter dados privados e permanecem fora do GitHub.
