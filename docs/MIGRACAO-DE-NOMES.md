# Migração do nome da branch

A branch de desenvolvimento passa a se chamar `desenvolvimento`. Os arquivos atuais, links de clone, instruções e verificações usam esse nome. A alteração não modifica o código da aplicação, a API ou o esquema do banco.

## Estado da hospedagem

O domínio `fieldiq-tcc.vercel.app` e o agendamento em uso permanecem na publicação anterior, validada com a base existente. O novo destino foi preparado com o mesmo código e as configurações de demonstração/push, sem retirar as configurações anteriores. O novo agendamento está inativo.

A publicação nova respondeu ao health, mas recusou uma sessão criada na publicação anterior. A atribuição do domínio foi revertida, e o destino anterior voltou a aceitar a mesma sessão. Portanto, a migração da hospedagem ainda não está concluída. O health sozinho não demonstra continuidade de dados ou autenticação.

## Por que conferir o Neon

A conexão do projeto possui ações de banco habilitadas para Preview. Nessa modalidade, o Neon pode criar `preview/<branch>` e injetar uma conexão específica durante o deploy, substituindo as variáveis de Preview somente naquela publicação. As variáveis gerais do painel não demonstram qual base foi utilizada efetivamente. Uma nova branch pode ter dados e sessões diferentes.

Antes de mudar o domínio, é necessário identificar a base efetivamente utilizada pelo destino em uso, conferir os dados e alinhar o novo destino à mesma base. Isso exige acesso às configurações do Neon; não deve ser feito apagando dados, copiando uma base em uso ou reinicializando contas.

## Critérios para concluir

1. Identificar as branches do banco e a conexão do destino em uso, sem publicar credenciais.
2. Ajustar o mapeamento do novo destino preservando a base ativa e quaisquer registros da prévia isolada.
3. Testar a prévia protegida com uma sessão criada antes da migração e conferir os dados de cada perfil, sem criar atendimentos fictícios na base em uso.
4. Alterar o destino do domínio somente após esses testes e manter possibilidade de retorno à publicação validada.
5. Conferir notificações/agendamento antes de desativar a rotina anterior.
6. Retirar a branch antiga somente depois de verificar também as regras de limpeza de branches da integração.

Os commits e registros históricos permanecem preservados. A retirada de um nome dos arquivos atuais não remove versões antigas do Git.

## Referências

- [Neon: integração gerenciada pela Vercel](https://neon.com/docs/guides/vercel-managed-integration)
- [Vercel: ações de integração durante o deploy](https://vercel.com/docs/integrations/create-integration/deployment-integration-action)
