# Proteção do repositório

Este guia separa o que está nos arquivos do projeto das configurações que precisam ser aplicadas no GitHub e na Vercel. Criar `SECURITY.md` ou adicionar um workflow não ativa proteção de branch automaticamente.

## Regras propostas para o GitHub

Em **Settings → Rules → Rulesets**, crie um ruleset de branches com os alvos `main` e `codex/banco-e-recorrencias`. A configuração proposta também está em [protecao-branches.json](../.github/protecao-branches.json), para conferência ou importação quando disponível no painel:

| Configuração | Proposta |
| --- | --- |
| Enforcement status | Active, depois de conferir os alvos e o fluxo de atualização. |
| Restrict deletions | Ativado. |
| Block force pushes | Ativado. |
| Bypass | Sem exceções gerais; avaliar qualquer exceção necessária ao fluxo do mantenedor. |

Como alternativa, configure a proteção de cada branch em **Settings → Branches** e mantenha desativadas as permissões de force push e exclusão. Não habilite force push para atualizar documentação.

Após uma execução bem-sucedida do workflow, podem ser exigidos os checks **Código, testes e documentação** e **Segredos no Git**, junto com pull requests para a branch de destino. Essa exigência muda o fluxo de publicação e deve ser aprovada pelo mantenedor. Em um projeto individual, exigir aprovação de outro revisor sem que ele exista pode impedir a integração: o autor não aprova o próprio pull request.

As regras descritas aqui são uma proposta de configuração. A auditoria inicial encontrou as duas branches sem proteção; a presença deste documento não indica que o painel já tenha sido alterado.

## Alertas e relato privado

Confira em **Settings → Security** a disponibilidade de secret scanning, push protection, Dependabot alerts e private vulnerability reporting. Ative os recursos gratuitos disponíveis, sem contratar plano ou conceder novas permissões sem decisão do mantenedor. O canal de relato citado no [SECURITY.md](../SECURITY.md) depende da ativação de private vulnerability reporting.

Restrinja colaboradores, aplicações instaladas e tokens às permissões necessárias. Uma pessoa com acesso de escrita pode introduzir código que use os segredos acessíveis durante build ou execução; por isso, controle de acesso e revisão continuam necessários.

## Workflow sem credenciais da aplicação

[verificacoes.yml](../.github/workflows/verificacoes.yml) roda em pushes das branches principais e em pull requests. Usa `contents: read`; o job do Gitleaks também possui leitura de pull requests. O checkout não mantém a credencial no Git. Dependências são instaladas com `npm ci --ignore-scripts`. Não há etapa de deploy, download de `.env` ou acesso ao banco publicado.

Gitleaks 8.30.1 verifica o intervalo da alteração e o histórico disponível, com valores ocultos na saída. A action tem versão fixada por SHA; para repositório de conta pessoal, não exige licença adicional. Os relatórios SARIF, comentários e resumos automáticos da action estão desativados para reduzir exposição de detalhes. O resultado do job e o log com valores ocultos continuam acessíveis conforme a visibilidade do repositório.

Uma falha pode indicar um segredo real ou um exemplo que precisa de revisão. Não ignore uma pasta inteira para fazer o check passar. Em caso de segredo real, a primeira providência é revogar ou rotacionar a credencial. Testes e auditoria não garantem ausência de falhas.

O [.gitleaksignore](../.gitleaksignore) contém uma única exceção por fingerprint histórico: a expressão `env.VAPID_PRIVATE_KEY` foi classificada como se fosse o valor de uma chave. Ela apenas lê a variável do servidor. A exceção identifica o commit, arquivo, regra e linha; não libera o arquivo inteiro nem futuras credenciais.

## Vercel e banco hospedado

Na auditoria de 2 de dezembro de 2026, **Git Fork Protection** estava habilitado. Mantenha-o ativo e revise o código antes de autorizar um deploy de fork. Uma cópia independente do repositório não herda as variáveis de ambiente do projeto original.

As variáveis de conexão do PostgreSQL estavam configuradas para Production e Preview sem filtro de branch. Restringir Preview à branch autorizada e separar bases/credenciais por ambiente reduz o alcance de uma publicação indevida. Essa mudança depende de configuração e teste próprios; não é realizada por este workflow ou por este guia. Senhas do site, permissões do banco e parâmetros da hospedagem devem ser alterados de forma coordenada para preservar o acesso.

O alias público de demonstração e a branch de produção da Vercel são configurações distintas da branch padrão do GitHub. Atualizar documentação na branch de trabalho não incorpora código à `main`.

## Referências

- [GitHub: branches protegidas](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub: segurança em Actions](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub: tratamento de dados expostos](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
- [Vercel: configurações de segurança](https://vercel.com/docs/project-configuration/security-settings)
- [Gitleaks Action](https://github.com/gitleaks/gitleaks-action)
