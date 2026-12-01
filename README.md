# FitLife — Sistema de Academia

## Sobre o projeto

O FitLife é um projeto acadêmico desenvolvido com o objetivo de organizar funcionalidades básicas de uma academia, permitindo o gerenciamento de treinos, exercícios e informações relacionadas aos alunos.

O projeto foi dividido em quatro partes: desenvolvimento mobile, programação em C# com .NET, modelagem de banco de dados e gerenciamento de projetos utilizando Scrum.

## 1. Desenvolvimento Mobile

**Tecnologias:** React Native, Expo e JavaScript.

O aplicativo possui as seguintes funcionalidades:

- Tela inicial com apresentação e resumo dos treinos.
- Cadastro de novos treinos.
- Listagem dos treinos cadastrados.
- Edição das informações dos treinos.
- Exclusão de treinos com confirmação.
- Consulta de uma agenda semanal demonstrativa.
- Tela de perfil do aluno.
- Alteração do nome de exibição.
- Armazenamento local dos treinos utilizando AsyncStorage.

### Informações dos treinos

Cada treino pode conter:
- Nome do treino.
- Objetivo.
- Dias da semana.
- Descrição dos exercícios.

## 2. Programação Aplicada em .NET

**Tecnologia:** C# com .NET 8.

Foi desenvolvida uma aplicação de console para demonstrar conceitos de programação orientada a objetos.

### Funcionalidades e conceitos implementados

- **Orientação a objetos:** organização do código por classes.
- **Encapsulamento:** controle de acesso e alteração dos atributos.
- **Herança:** a classe Aluno herda características da classe Pessoa.
- **Validação de dados:** verificação de nome, e-mail e objetivo.
- **Tratamento de exceções:** identificação e tratamento de dados inválidos.
- **CRUD:** cadastro, consulta, atualização e exclusão de alunos.
- **Repositório:** armazenamento dos registros em memória utilizando Dictionary.

## 3. Programação de Banco de Dados

**Tecnologia:** Microsoft SQL Server.

Foi desenvolvido um modelo relacional para organizar as informações do sistema FitLife.

### Tabelas desenvolvidas

- Aluno
- Instrutor
- Treino
- Exercicio
- TreinoExercicio
- AgendamentoAula

### Relacionamentos

- Um aluno pode possuir vários treinos.
- Um instrutor pode orientar vários treinos.
- Um treino pode possuir vários exercícios.
- Um aluno pode realizar vários agendamentos de aulas.
- Um instrutor pode conduzir vários agendamentos.

### Recursos implementados no modelo

- Chaves primárias.
- Chaves estrangeiras.
- Restrições de integridade.
- Índices.
- Dados demonstrativos.
- Consultas SQL.

Também foi incluído um script complementar de modelagem do banco de dados do AgendaPro.

## 4. Gerenciamento de Projetos Ágil

Foi elaborado um planejamento do projeto utilizando a metodologia Scrum.

### Elementos documentados

- Product Backlog.
- Histórias de usuário.
- Priorização de requisitos.
- Planejamento de quatro Sprints.
- Papéis do Scrum.
- Sprint Planning.
- Daily Scrum.
- Sprint Review.
- Sprint Retrospective.
- Critérios de aceite.
- Definition of Done.
- Identificação de riscos e ações preventivas.

## Organização dos arquivos

```text
FitLife-Compensacao/
│
├── mobile/
│   ├── App.js
│   ├── app.json
│   ├── package.json
│   └── README.md
│
├── dotnet/
│   └── FitLifeAcademia/
│       ├── Program.cs
│       ├── FitLifeAcademia.csproj
│       └── README.md
│
├── database/
│   ├── 01_fitlife_schema.sql
│   ├── 02_agendapro_schema.sql
│   └── MODELO_RELACIONAL.md
│
├── scrum/
│   └── PLANEJAMENTO_SCRUM_FITLIFE.md
│
├── README.md
└── ENTREGA_E_TESTES.md
```

## Observações técnicas

O aplicativo mobile utiliza armazenamento local no dispositivo. A aplicação em C# utiliza armazenamento em memória para demonstrar as operações CRUD. Os scripts SQL representam a estrutura relacional dos bancos de dados.

Os componentes foram desenvolvidos separadamente e ainda não possuem integração entre aplicativo mobile, API e banco de dados remoto.
