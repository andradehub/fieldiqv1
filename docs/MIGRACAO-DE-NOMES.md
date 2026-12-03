# Migração do nome da branch

A branch padrão e de trabalho no GitHub é `desenvolvimento`. Links, comandos de clone, instruções e verificações usam esse nome. A mudança não alterou o código da aplicação, a API ou o esquema do banco.

## Estado da hospedagem

O domínio `fieldiq-tcc.vercel.app` acompanha `desenvolvimento` na Preview da Vercel. A base utilizada continua sendo a mesma que estava em uso: sua branch no Neon agora se chama `preview/desenvolvimento`. O identificador da branch, o endpoint de conexão e os registros foram preservados. A prévia isolada permanece como `preview/validacao-isolada`.

O agendamento `notificacoes` está ativo na nova branch, com a cadência e o destino anteriores. Sua invocação de verificação terminou com sucesso; a agenda anterior foi desativada. O endereço público, as credenciais de acesso e o par de chaves de push permanecem os mesmos. A branch de produção da Vercel continua sendo `main`; a demonstração permanece uma Preview, sem promoção a produção.

## Como a continuidade foi verificada

Na primeira tentativa, o health respondeu, mas uma sessão existente não foi reconhecida. O domínio voltou ao destino anterior. A conferência no Neon identificou duas bases: a existente, com 179 chamados e uma solicitação de cliente, e a prévia isolada, com 177 chamados e nenhuma solicitação.

A integração do Neon pode criar `preview/<branch>` e injetar uma conexão específica durante o deploy, substituindo as variáveis de Preview somente naquela publicação. Por isso, conferir apenas os nomes das variáveis ou o health não demonstra continuidade de dados.

A base isolada foi renomeada para liberar o nome esperado pela integração. A base existente recebeu esse nome, preservando seu endpoint. Uma nova publicação protegida foi testada antes da troca do domínio: sessões criadas anteriormente de Cliente, Técnico, Supervisor e Administrativo foram aceitas, com os mesmos registros autorizados. O Administrativo consultou os 179 chamados, e o cliente manteve sua solicitação. Depois da troca, as mesmas sessões continuaram válidas.

A configuração de push preservou a chave pública e os vínculos de dispositivos consultados. A verificação do agendamento foi feita pela própria plataforma, sem divulgar o segredo da rotina. Não foram criados chamados fictícios nem alterados cadastros para testar a migração. Os relatórios ficam na pasta privada do ambiente de trabalho.

## Cuidados para outras mudanças de nome

1. Identifique a base e o endpoint efetivamente utilizados pela publicação em uso.
2. Confira as ações de Preview da integração; uma nova branch pode receber dados isolados.
3. Preserve a base ativa e qualquer prévia existente, sem reinicializar contas ou restaurar dados sobre uma base em uso.
4. Teste a prévia protegida com uma sessão anterior e confira os registros autorizados antes de trocar o domínio.
5. Valide a rotina nova antes de desativar a anterior.
6. Confira o tipo de integração e suas regras de limpeza antes de retirar referências antigas.

Na integração gerenciada pela Vercel, a limpeza de branches do Neon depende da remoção das publicações associadas. As publicações antigas foram preservadas. Os commits e registros históricos também permanecem; a mudança dos arquivos atuais não apaga versões antigas do Git.

## Referências

- [Neon: integração gerenciada pela Vercel](https://neon.com/docs/guides/vercel-managed-integration)
- [Neon: limpeza das branches de Preview](https://neon.com/docs/guides/vercel-branch-cleanup)
- [Vercel: ações de integração durante o deploy](https://vercel.com/docs/integrations/create-integration/deployment-integration-action)