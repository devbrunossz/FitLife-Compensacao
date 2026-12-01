# Checklist de entrega e testes — FitLife

## Antes de enviar

- [ ] Confirmar no AVA ou com o professor se há instruções adicionais além dos temas manuscritos nos formulários.
- [ ] Substituir/confirmar nome, turma e dados acadêmicos apenas se o professor solicitar no relatório.
- [ ] Executar o aplicativo mobile em Expo e testar as telas.
- [ ] Executar o projeto .NET com `dotnet run`.
- [ ] Executar o script SQL em uma instância de teste do SQL Server.
- [ ] Revisar os arquivos e remover dados pessoais, senhas e credenciais.
- [ ] Capturar telas reais das execuções.
- [ ] Publicar os arquivos em repositório GitHub e conferir se o README aparece corretamente.

## Testes sugeridos — Mobile

1. Abrir o app e conferir a tela inicial.
2. Abrir a aba Treinos.
3. Cadastrar um treino com nome e objetivo.
4. Confirmar que o treino aparece na lista.
5. Fechar e reabrir o app para verificar a persistência local.
6. Excluir o treino de teste.
7. Conferir as abas Agenda e Perfil.

## Testes sugeridos — .NET

1. `dotnet restore`
2. `dotnet build`
3. `dotnet run`
4. Conferir o cadastro, listagem, atualização e remoção demonstrados no console.
5. Conferir a mensagem de validação ao tentar cadastrar um aluno com nome vazio.

## Testes sugeridos — SQL Server

1. Executar o script em ambiente de teste.
2. Conferir se as tabelas e chaves foram criadas.
3. Inserir um aluno, um instrutor, um treino e um exercício.
4. Consultar os registros.
5. Testar as restrições de chave estrangeira e unicidade.

## Evidências

Inclua somente capturas de tela feitas após executar cada componente no seu computador. Não use imagens ilustrativas como se fossem evidência de funcionamento.
