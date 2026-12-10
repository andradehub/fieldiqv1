# Segurança

O FieldIQ é um protótipo acadêmico de gestão de chamados. A demonstração publicada utiliza dados fictícios. Informações sobre autenticação, permissões e proteção dos dados estão em [Segurança e privacidade](docs/SEGURANCA-E-PRIVACIDADE.md).

A demonstração para apresentação oferece entrada sem senha em seis contas fictícias fixas, inclusive Administrativo / RH. Isso permite aos visitantes usar as ações desses perfis no ambiente compartilhado; não representa controle de acesso para uma operação real. No banco remoto, o recurso exige `DEMO_MODE=1` e `DEMO_QUICK_LOGIN=1`. Não o habilite com dados reais. O servidor mantém a lista de contas permitidas e emite sessões normais; nenhuma senha é entregue ao navegador.

## Comunicar uma vulnerabilidade

Use [Security → Advisories → Report a vulnerability](https://github.com/andradehub/fieldiqv1/security/advisories/new) quando o relato privado estiver habilitado. Se a opção não aparecer, solicite ao mantenedor um canal privado antes de compartilhar os detalhes. Ainda não há e-mail público específico nem prazo de resposta estabelecido.

Inclua a versão ou commit afetado, as condições necessárias, o comportamento observado e um exemplo mínimo com dados fictícios. Evite colocar senhas, tokens, CPF, documentos, dados de clientes ou formas de explorar uma falha em issues e comentários públicos. Interrompa a verificação se ela alcançar informações de terceiros. O código público não constitui autorização para testar a hospedagem de terceiros ou executar ações destrutivas na demonstração compartilhada.

## Código público e acesso à hospedagem

Uma cópia do repositório pode ser modificada e executada com banco próprio. Ela não recebe as variáveis privadas da Vercel, as credenciais do banco hospedado ou permissão de escrita no repositório original. O acesso ao sistema publicado depende de autenticação e das permissões verificadas pela API.

Contribuições devem passar por revisão antes de receber acesso a ambientes ou segredos. A proteção contra implantação de forks da Vercel deve permanecer habilitada. Código de um pull request precisa ser revisado antes de autorizar uma publicação que tenha credenciais do banco.

## Credenciais e arquivos privados

Mantenha `.env`, chaves privadas, banco local, sessões, backups e relatórios de teste fora do Git. O `.env.example` documenta os nomes das variáveis com valores de exemplo. Contas, contatos e avatares versionados são fictícios; a senha conhecida da demonstração local não deve ser usada em um ambiente acessível pela internet.

Uma credencial exposta precisa ser revogada ou trocada no provedor. Excluir uma linha do arquivo não remove os commits antigos nem as cópias que já foram feitas. A reescrita do histórico só deve ocorrer após avaliar seus efeitos e coordenar a alteração.

## Verificações do repositório

O workflow [Verificações](.github/workflows/verificacoes.yml) executa testes, sintaxe, build, links locais, inspeção de caminhos privados, auditoria de dependências e Gitleaks. As ações são fixadas por commit, as permissões são de leitura e as credenciais de banco/Vercel não são fornecidas aos jobs. Relatórios de segredos não são enviados como artefatos ou comentários.

O workflow informa falhas depois que um commit é enviado. Exigir seu resultado antes de aceitar alterações depende das regras de proteção das branches. Ele não substitui a revisão do código, a proteção contra segredos no próprio push nem a autorização no servidor. O procedimento de configuração está em [Proteção do repositório](docs/PROTECAO-DO-REPOSITORIO.md).

## Escopo de manutenção

A revisão em desenvolvimento está em `desenvolvimento`. Versões históricas não têm suporte de segurança separado. Não existe certificação de segurança ou de conformidade com a LGPD; a utilização com dados reais exige avaliação do ambiente, dos acessos e dos procedimentos da organização.
