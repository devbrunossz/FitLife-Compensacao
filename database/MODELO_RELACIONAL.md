# Modelo relacional — FitLife

## Entidades e relacionamentos

- **Aluno (1) — (N) Treino:** um aluno pode possuir vários treinos; cada treino pertence a um aluno.
- **Instrutor (1) — (N) Treino:** um instrutor pode orientar vários treinos; o instrutor do treino é opcional.
- **Treino (N) — (N) Exercicio:** resolvido pela tabela associativa `TreinoExercicio`, que registra ordem, séries e repetições.
- **Aluno (1) — (N) AgendamentoAula:** um aluno pode realizar vários agendamentos.
- **Instrutor (1) — (N) AgendamentoAula:** um instrutor pode conduzir vários agendamentos.

## Chaves

Cada tabela possui uma chave primária. As chaves estrangeiras garantem a referência entre aluno, instrutor, treino, exercício e agendamento. E-mails de aluno e instrutor são únicos.

## Normalização (visão didática)

Os dados de aluno e instrutor ficam em tabelas próprias; exercícios não são repetidos como colunas dentro de treino; a relação N:N é resolvida por `TreinoExercicio`. Isso reduz duplicidade e facilita consultas e manutenção.

## Arquivo SQL

Execute `01_fitlife_schema.sql` em ambiente de teste SQL Server. O script cria o banco `FitLifeDb`, as tabelas, restrições, índices, dados demonstrativos e consultas.

## Modelo complementar — AgendaPro

O arquivo `02_agendapro_schema.sql` representa o banco do sistema AgendaPro:

- **Usuario (1) — (N) Agendamento:** um usuário pode solicitar vários agendamentos.
- **Servico (1) — (N) Agendamento:** um serviço pode estar associado a vários agendamentos.
- O agendamento possui data/hora, status e observação.

Assim, o material de banco de dados contém o modelo do FitLife e um modelo complementar do AgendaPro. Execute cada script no SQL Server em ambiente de teste.
