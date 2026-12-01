/*
  FITLIFE — Modelo relacional didático para SQL Server
  Entidades: Aluno, Instrutor, Treino, Exercicio, TreinoExercicio e AgendamentoAula.
  Execute em uma instância de desenvolvimento/teste do SQL Server.
*/
IF DB_ID(N'FitLifeDb') IS NULL
    CREATE DATABASE FitLifeDb;
GO
USE FitLifeDb;
GO

IF OBJECT_ID('dbo.AgendamentoAula', 'U') IS NOT NULL DROP TABLE dbo.AgendamentoAula;
IF OBJECT_ID('dbo.TreinoExercicio', 'U') IS NOT NULL DROP TABLE dbo.TreinoExercicio;
IF OBJECT_ID('dbo.Exercicio', 'U') IS NOT NULL DROP TABLE dbo.Exercicio;
IF OBJECT_ID('dbo.Treino', 'U') IS NOT NULL DROP TABLE dbo.Treino;
IF OBJECT_ID('dbo.Instrutor', 'U') IS NOT NULL DROP TABLE dbo.Instrutor;
IF OBJECT_ID('dbo.Aluno', 'U') IS NOT NULL DROP TABLE dbo.Aluno;
GO

CREATE TABLE dbo.Aluno (
    AlunoId INT IDENTITY(1,1) CONSTRAINT PK_Aluno PRIMARY KEY,
    Nome NVARCHAR(120) NOT NULL,
    Email NVARCHAR(180) NOT NULL,
    DataNascimento DATE NULL,
    Objetivo NVARCHAR(250) NULL,
    DataCadastro DATETIME2 NOT NULL CONSTRAINT DF_Aluno_DataCadastro DEFAULT SYSDATETIME(),
    CONSTRAINT UQ_Aluno_Email UNIQUE (Email)
);
GO

CREATE TABLE dbo.Instrutor (
    InstrutorId INT IDENTITY(1,1) CONSTRAINT PK_Instrutor PRIMARY KEY,
    Nome NVARCHAR(120) NOT NULL,
    Email NVARCHAR(180) NOT NULL,
    Especialidade NVARCHAR(120) NULL,
    CONSTRAINT UQ_Instrutor_Email UNIQUE (Email)
);
GO

CREATE TABLE dbo.Treino (
    TreinoId INT IDENTITY(1,1) CONSTRAINT PK_Treino PRIMARY KEY,
    AlunoId INT NOT NULL,
    InstrutorId INT NULL,
    Nome NVARCHAR(120) NOT NULL,
    Objetivo NVARCHAR(250) NOT NULL,
    DataCriacao DATETIME2 NOT NULL CONSTRAINT DF_Treino_DataCriacao DEFAULT SYSDATETIME(),
    Ativo BIT NOT NULL CONSTRAINT DF_Treino_Ativo DEFAULT 1,
    CONSTRAINT FK_Treino_Aluno FOREIGN KEY (AlunoId) REFERENCES dbo.Aluno(AlunoId),
    CONSTRAINT FK_Treino_Instrutor FOREIGN KEY (InstrutorId) REFERENCES dbo.Instrutor(InstrutorId)
);
GO

CREATE TABLE dbo.Exercicio (
    ExercicioId INT IDENTITY(1,1) CONSTRAINT PK_Exercicio PRIMARY KEY,
    Nome NVARCHAR(120) NOT NULL,
    GrupoMuscular NVARCHAR(80) NOT NULL,
    Descricao NVARCHAR(500) NULL
);
GO

CREATE TABLE dbo.TreinoExercicio (
    TreinoId INT NOT NULL,
    ExercicioId INT NOT NULL,
    Ordem INT NOT NULL,
    Series TINYINT NOT NULL,
    Repeticoes NVARCHAR(30) NOT NULL,
    Observacao NVARCHAR(250) NULL,
    CONSTRAINT PK_TreinoExercicio PRIMARY KEY (TreinoId, ExercicioId),
    CONSTRAINT FK_TreinoExercicio_Treino FOREIGN KEY (TreinoId) REFERENCES dbo.Treino(TreinoId) ON DELETE CASCADE,
    CONSTRAINT FK_TreinoExercicio_Exercicio FOREIGN KEY (ExercicioId) REFERENCES dbo.Exercicio(ExercicioId),
    CONSTRAINT CK_TreinoExercicio_Series CHECK (Series > 0),
    CONSTRAINT CK_TreinoExercicio_Ordem CHECK (Ordem > 0)
);
GO

CREATE TABLE dbo.AgendamentoAula (
    AgendamentoId INT IDENTITY(1,1) CONSTRAINT PK_AgendamentoAula PRIMARY KEY,
    AlunoId INT NOT NULL,
    InstrutorId INT NOT NULL,
    DataHoraInicio DATETIME2 NOT NULL,
    DataHoraFim DATETIME2 NOT NULL,
    TipoAula NVARCHAR(100) NOT NULL,
    Status NVARCHAR(20) NOT NULL CONSTRAINT DF_Agendamento_Status DEFAULT 'Agendado',
    CONSTRAINT FK_Agendamento_Aluno FOREIGN KEY (AlunoId) REFERENCES dbo.Aluno(AlunoId),
    CONSTRAINT FK_Agendamento_Instrutor FOREIGN KEY (InstrutorId) REFERENCES dbo.Instrutor(InstrutorId),
    CONSTRAINT CK_Agendamento_Periodo CHECK (DataHoraFim > DataHoraInicio),
    CONSTRAINT CK_Agendamento_Status CHECK (Status IN ('Agendado','Concluido','Cancelado'))
);
GO

CREATE INDEX IX_Treino_AlunoId ON dbo.Treino(AlunoId);
CREATE INDEX IX_Agendamento_DataHora ON dbo.AgendamentoAula(DataHoraInicio);
GO

-- Dados de exemplo para testes em ambiente acadêmico.
INSERT INTO dbo.Aluno (Nome, Email, DataNascimento, Objetivo)
VALUES (N'Ana Souza', N'ana.souza@example.com', '2002-05-10', N'Condicionamento físico');

INSERT INTO dbo.Instrutor (Nome, Email, Especialidade)
VALUES (N'Carlos Lima', N'carlos.lima@example.com', N'Musculação');

INSERT INTO dbo.Treino (AlunoId, InstrutorId, Nome, Objetivo)
VALUES (1, 1, N'Treino A — Superior', N'Fortalecimento');

INSERT INTO dbo.Exercicio (Nome, GrupoMuscular, Descricao)
VALUES (N'Supino reto', N'Peito', N'Execução orientada por profissional.'),
       (N'Remada baixa', N'Costas', N'Execução orientada por profissional.');

INSERT INTO dbo.TreinoExercicio (TreinoId, ExercicioId, Ordem, Series, Repeticoes)
VALUES (1, 1, 1, 3, N'10 a 12'), (1, 2, 2, 3, N'10 a 12');
GO

-- Consultas demonstrativas.
SELECT a.AlunoId, a.Nome, t.TreinoId, t.Nome AS Treino
FROM dbo.Aluno AS a
LEFT JOIN dbo.Treino AS t ON t.AlunoId = a.AlunoId;

SELECT t.Nome AS Treino, e.Nome AS Exercicio, te.Series, te.Repeticoes, te.Ordem
FROM dbo.Treino AS t
INNER JOIN dbo.TreinoExercicio AS te ON te.TreinoId = t.TreinoId
INNER JOIN dbo.Exercicio AS e ON e.ExercicioId = te.ExercicioId
ORDER BY t.TreinoId, te.Ordem;
GO
