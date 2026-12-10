# Instalação e execução

## Executar o projeto

### Requisitos

- Node.js **22 ou superior**, conforme `package.json`.
- npm, fornecido com o Node.js.
- Navegador atualizado.
- Git, para clonar o repositório.
- Docker é opcional e serve apenas para executar um PostgreSQL convencional separado.

A conexão com a internet é necessária para instalar as dependências. Depois da instalação, interface, ícones, fontes, gráficos e análise local do histórico funcionam sem uma API externa. A identificação de recorrências é local e não usa LLM.

### Obter a versão funcional

Execute na pasta/unidade em que deseja guardar o projeto:

```powershell
git clone --branch desenvolvimento https://github.com/andradehub/fieldiqv1.git
cd fieldiqv1
npm ci
npm start
```

Se o repositório já está no computador, execute `npm ci` e `npm start` na sua raiz, onde fica `package.json`.

- Área interna: [http://127.0.0.1:4173](http://127.0.0.1:4173).
- Portal do cliente: [http://127.0.0.1:4173/cliente.html](http://127.0.0.1:4173/cliente.html).
- No Windows, [INICIAR-FIELDIQ.cmd](../INICIAR-FIELDIQ.cmd) instala dependências se necessário e inicia o servidor a partir da pasta correta.
- `Ctrl+C` no terminal encerra o servidor.
- `npm run dev` inicia o servidor com observação de alterações do Node.

Abrir `index.html` diretamente pelo explorador de arquivos não inicia a API nem o banco.

Para abrir em celulares e outros computadores da mesma rede no Windows:

1. Feche o servidor anterior com `Ctrl+C`, se estiver aberto.
2. Execute [INICIAR-FIELDIQ-REDE.cmd](../INICIAR-FIELDIQ-REDE.cmd). Na primeira configuração do firewall, clique com o botão direito e escolha **Executar como administrador**. Nas próximas vezes, isso só será necessário se a configuração da rede mudar.
3. O inicializador mostra o endereço `http://IP-DO-COMPUTADOR:4173`. Abra esse endereço nos aparelhos conectados à mesma rede Wi-Fi ou cabo. Para clientes, acrescente `/cliente.html`.
4. Mantenha o computador ligado e a janela do servidor aberta. Cada acesso continua sujeito ao login e às permissões da aplicação. As contas fictícias da demonstração continuam disponíveis; use somente dados fictícios nesse modo HTTP local.

O [script de rede](../scripts/local-network.ps1) identifica a conexão com gateway e vincula o servidor ao IPv4 dessa conexão. Cria ou atualiza apenas a regra `FieldIQ-LAN-TCP-4173`, limitada ao Node, à porta, ao endereço, à interface, ao perfil atual e à sub-rede IPv4 identificada. Não muda o perfil geral da rede nem desativa o firewall. O inicializador original continua usando o endereço local padrão. Isso disponibiliza uma demonstração na rede local; não publica o site na internet.

Para conferir o endereço sem iniciar o servidor nem alterar o firewall, execute `powershell -NoProfile -File scripts/local-network.ps1 -CheckOnly`. Se houver várias conexões com gateway, informe `-InterfaceIndex NUMERO`, consultando os índices com `Get-NetIPConfiguration`. É possível usar `-Port NUMERO`; o inicializador de rede usa `4173` por padrão, independentemente do `PORT` do `.env`. Para preparar somente o firewall, use `-ConfigureOnly` em PowerShell como administrador. Para desativar a regra posteriormente, use `-Disable` como administrador e feche o servidor. As opções operam apenas na regra da porta informada.

O IP pode mudar ao reconectar a rede; confira o endereço exibido em cada inicialização. No celular, `127.0.0.1` aponta para o próprio aparelho. Se não abrir, confira se ambos estão na mesma rede e se o roteador bloqueia a comunicação entre clientes (comum em redes de visitantes). O script não configura roteador, encaminhamento de portas ou acesso externo.

### Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instalar as versões registradas em `package-lock.json`. |
| `npm start` | Executar a aplicação e carregar `.env`, quando existir. |
| `npm run dev` | Executar com reinicialização ao alterar o servidor. |
| `npm run build` | Gerar a interface e os recursos locais em `public/`. |
| `npm run check` | Verificar a sintaxe dos arquivos JavaScript da aplicação, API e scripts. |
| `npm test` | Executar os testes automatizados de API, dados, regras e lógica de apresentação. |
| `npm run test:browser` | Executar a suíte geral de interface. |
| `npm run db:init` | Inicializar/atualizar o esquema e informar a quantidade de chamados. |
| `npm run db:export` | Exportar dados de domínio para `.fieldiq/exports/fieldiq-dominio.sql`. |
| `npm run admin:create` | Criar uma conta Administrativo usando variáveis de ambiente. |
| `npm run push:keys -- --contato=mailto:seu-email` | Criar chaves VAPID privadas locais, sem exibir ou substituir chaves existentes. |
| `npm run demo:expandir` | Complementar uma base demonstrativa anterior, com servidor encerrado e backup. |
| `node test/browser-operations.mjs` | Verificar operações e filtros em celular/tablet. |
| `node test/browser-followups.mjs` | Verificar rascunhos, cargos, imagens, portal e triagem. |
| `node test/browser-review.mjs` | Verificar visual dos cabeçalhos, prioridades, Meus chamados, perfil detalhado e inclusão pela supervisão. |
| `node test/browser-team.mjs` | Verificar colaboração entre contas, conflito de edição, assumir e liberar. |
| `node test/browser-notifications.mjs` | Verificar central, leitura, rascunhos e troca de conta. |
| `node test/browser-push.mjs` | Verificar inscrição, service worker e logout, com entrega simulada. |
| `node test/browser-demo.mjs` | Verificar base ampliada, avatares e consulta por zona. |

Scripts que acessam o PGlite local, como `db:init`, `db:export` e `admin:create`, devem ser usados com o servidor encerrado. A exportação da interface pode ser usada enquanto ele está aberto.

## Configuração do ambiente

Copie [`.env.example`](../.env.example) para `.env` quando precisar personalizar o ambiente. O servidor e os scripts npm de banco carregam esse arquivo.

| Variável | Uso |
| --- | --- |
| `PORT` | Porta do servidor local; padrão `4173`. |
| `HOST` | Endereço de escuta; padrão `127.0.0.1`. |
| `DATABASE_URL` | Conexão de PostgreSQL convencional; ausente, usa PGlite. |
| `FIELDIQ_DATA_DIR` | Diretório alternativo do PGlite; padrão `.fieldiq/data`. |
| `DEMO_MODE` | Em banco remoto, `1` habilita os dados fictícios. Sem URL, o modo local é demonstrativo por padrão. |
| `DEMO_PASSWORD` | Senha das contas criadas na base demonstrativa remota; obrigatória para esse preenchimento. |
| `PGSSLMODE` | Configuração TLS do adaptador PostgreSQL; use o modo e certificados exigidos pelo provedor. |
| `APP_ORIGIN` | Origem adicional explicitamente admitida pela verificação de origem das operações de escrita. |
| `NODE_ENV` | Em produção, ativa cookie seguro e configuração de proxy do servidor. |
| `ADMIN_LOGIN`, `ADMIN_NAME` | Login e nome para `admin:create`. |
| `ADMIN_PASSWORD` | Senha de 12 a 200 caracteres para `admin:create`. |
| `ADMIN_REGISTRATION` | Matrícula opcional do Administrativo; padrão `ADM-001`. |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | Par de chaves Web Push do servidor; apenas a pública chega ao navegador. |
| `VAPID_SUBJECT` | Contato responsável pelo serviço em formato `mailto:` ou URL HTTPS. |
| `CRON_SECRET` | Segredo aleatório de pelo menos 32 caracteres para a rotina externa de SLA/envio. |

Para criar o primeiro Administrativo em uma base sem demonstração, configure `DATABASE_URL`, `DEMO_MODE=0` e as variáveis `ADMIN_*` no ambiente privado, e execute:

```powershell
npm run admin:create
```

Depois, remova `ADMIN_PASSWORD` do ambiente. Zonas e locais precisam existir antes dos vínculos de colaboradores e clientes; são cadastrados pelos fluxos disponíveis na aplicação.

Não publique `.env`, chaves de API, senhas reais ou URLs de conexão com credenciais.

## Publicação

### Endereço compartilhável de demonstração

O subdomínio gratuito `fieldiq-tcc.vercel.app` acompanha a branch `desenvolvimento` na Preview da Vercel, utilizando a base existente do Neon. A migração de nomes preservou os registros, o endpoint do banco e as sessões conferidas. A exceção de Deployment Protection vale somente para esse alias; as demais prévias continuam protegidas. Domínio e exceção são configurações da plataforma, não do `vercel.json`. Consulte [Migração de nomes](MIGRACAO-DE-NOMES.md) antes de trocar o destino ou excluir branches. Não foi adquirido domínio próprio.

As contas fictícias `tecnico.capital` (Carlos Mendes, Zona 04 — Barra da Tijuca) e `cliente.barra` receberam senhas individuais no banco remoto, diferentes da senha do Administrativo e da senha inicial da demonstração. As senhas são entregues ao responsável em arquivo privado; não ficam no repositório. A rotação preserva chamados e vínculos e revoga sessões/inscrições push anteriores dessas duas contas. Esse provisionamento remoto não altera as senhas da instalação local.

Verificação: sessões novas, sem cookie de bypass da Vercel, abriram os dois endereços com HTTP 200; a API sem sessão continuou respondendo 401. Login, isolamento da zona/locais, recusa de acesso administrativo e interface em 390 px foram conferidos. Senhas dos dois perfis foram recusadas no login Administrativo. Após mudanças de alias ou deploy, repita o acesso em janela privativa para conferir que o domínio público continua atribuído e acessível.

Para testes de push no iPhone, adicione **esse endereço curto** à Tela de Início pelo Safari e ative as notificações em Meu perfil. Inscrições de outro hostname não são transferidas automaticamente. Enviar teste tenta o envio imediatamente e distingue aceitação pelo serviço de recebimento no aparelho. O `vercel.json` declara Vercel Schedules a cada 15 minutos; em Preview é necessário ativá-lo e conferir o histórico. [Configuração, limites e estado](PUSH-E-PUBLICACAO.md).

Na Vercel, a interface estática e a API usam a raiz do repositório. O banco precisa estar em um serviço PostgreSQL persistente. A demonstração atual utiliza Neon; o adaptador não depende de autenticação do Supabase. As instruções abaixo descrevem a configuração de uma instalação própria.

1. Importe a versão/branch do repositório que deseja publicar. Em Settings → Build and Deployment → Root Directory, use a **raiz**, deixando o campo vazio. A subpasta antiga `fieldiqarchives` não contém a entrada atual da API; selecioná-la pode servir a página e deixar a API em 404. Essa configuração pertence ao painel, não ao vercel.json.
2. Selecione framework Other. `npm run build` gera `public/`; a entrada Node de `api/` é incluída pela plataforma.
   A configuração versionada executa `npm ci --omit=dev` antes do build, usando o lockfile. Chart.js, Lucide e Inter são dependências de produção e precisam estar instaladas para copiar os recursos locais. O comando explícito evita que uma configuração anterior do painel pule essa instalação.
3. Configure `DATABASE_URL` de um PostgreSQL persistente acessível ao servidor, com TLS/certificados válidos e conexão recomendada pelo provedor.
   Na integração Neon, o prefixo `DATABASE` gera `DATABASE_URL`. Separe o banco de Preview do ambiente de produção. As variáveis `DEMO_MODE`/`DEMO_PASSWORD` da demonstração devem ficar restritas ao ambiente/branch destinado aos testes.
4. Não use o disco efêmero de uma função serverless como armazenamento PGlite.
5. Para demonstração, configure `DEMO_MODE=1` e uma `DEMO_PASSWORD` própria. Para base sem preenchimento fictício, use `DEMO_MODE=0` e provisione o primeiro Administrativo no mesmo banco.
   Para exibir os botões de acesso sem senha na demonstração remota, configure também `DEMO_QUICK_LOGIN=1` e publique novamente. Restrinja essa variável ao ambiente/branch da apresentação. Sem ela, o banco remoto mantém apenas o login convencional. Os atalhos só funcionam com o modo demonstrativo ativo e são limitados às contas fictícias predefinidas; não ativam contas arbitrárias nem alteram senhas. Na demonstração local, os atalhos ficam disponíveis por padrão.
6. Confira permissões e dados de demonstração antes de usar o ambiente publicado.
7. Depois de publicar, valide login, isolamento de clientes/zonas, triagem, trabalho em equipe, anexos, encerramento e persistência.

A API serverless usa [api/handler.js](../api/handler.js), com encaminhamento para `/api/handler`, inclusão dos arquivos SQL e limite de 300 segundos. A primeira criação da demonstração remota executa migrações e preenchimento em transação e pode demorar mais que as requisições normais. Não coloque credenciais no frontend ou no repositório. Publicar código não comprova a operação do banco remoto.

## Solução de problemas

| Situação | O que verificar |
| --- | --- |
| Não abre em `127.0.0.1:4173` | Servidor iniciado na raiz; dependências instaladas; porta/host configurados. |
| Porta em uso ou banco local travado | Pode haver outra instância. Encerre-a antes de iniciar outro processo sobre o mesmo PGlite. |
| Abrir HTML mostra erros de API | Use `npm start`; o projeto depende de servidor e banco. |
| Cliente entra na página interna | A autenticação o encaminha a `cliente.html`; confirme o perfil da conta. |
| Técnico não vê registros de outra zona | É a regra de isolamento. Ajustes de zona são feitos pelo Administrativo. |
| Técnico não consegue iniciar | Precisa ser responsável/participante autorizado e o chamado deve ter responsável principal. |
| Não consegue concluir | Apenas responsável principal/gestão; solução obrigatória e revisão atual. |
| Transferência ou desativação bloqueada | Reatribua responsabilidades e encerre participações em chamados pendentes. |
| Conta inativa não entra | Defina senha e ativação pela gestão autorizada. |
| CPF duplicado/inválido | Confira dígitos e cadastros existentes; a verificação não consulta cadastro oficial. |
| Anexo rejeitado | Confira formato real, extensão, duplicidade, tamanho e permissões. |
| Lembrete indisponível | Solicitação já triada ou ainda dentro do intervalo de uma hora. |
| Vercel informa banco indisponível | Verifique `DATABASE_URL`, rede, certificados e configuração do serviço PostgreSQL. |
| Mudou de banco e os dados sumiram | PGlite e PostgreSQL remoto têm armazenamentos separados; a configuração não migra os registros. |
