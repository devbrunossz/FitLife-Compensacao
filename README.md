# FitLife — Pacote de Compensação de Faltas

Pacote acadêmico organizado para apoiar quatro disciplinas usando o mesmo domínio (academia), sem afirmar que os quatro componentes já estão integrados em produção.

## Conteúdo

- `mobile/`: aplicativo mobile React Native com Expo e persistência local via AsyncStorage.
- `dotnet/FitLifeAcademia/`: aplicação console em C#/.NET 8 demonstrando orientação a objetos, encapsulamento, herança, tratamento de exceções e CRUD em memória.
- `database/`: modelos relacionais e scripts SQL Server para FitLife e AgendaPro.
- `scrum/`: documento de planejamento ágil com Scrum, backlog, sprints, papéis e critérios de aceite.

## Observação importante

Os componentes são entregas didáticas relacionadas ao mesmo tema. O aplicativo mobile usa armazenamento local no dispositivo; o projeto C# demonstra CRUD em memória; e o script SQL representa a modelagem relacional. Eles ainda não formam uma solução integrada com API e banco remoto.

## Como executar o aplicativo mobile

1. Instale Node.js LTS.
2. Abra um terminal na pasta `mobile`.
3. Execute `npm install`.
4. Execute `npx expo start`.
5. Abra pelo Expo Go no celular ou emulador compatível.

## Como executar o projeto .NET

1. Instale o .NET 8 SDK.
2. Abra um terminal na pasta `dotnet/FitLifeAcademia`.
3. Execute `dotnet restore`.
4. Execute `dotnet run`.

## Banco de dados

Os scripts `database/01_fitlife_schema.sql` (FitLife) e `database/02_agendapro_schema.sql` (AgendaPro) foram escritos para SQL Server. Revise o banco/instância de destino antes de executar. Cada script cria seu próprio banco se o usuário tiver permissão para criar bancos.

## Entrega

Leia `ENTREGA_E_TESTES.md` antes de enviar ao professor. Faça capturas de tela reais da execução e não declare testes que não foram realizados no seu computador.
