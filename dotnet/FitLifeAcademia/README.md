# FitLifeAcademia — Programação Aplicada em .NET

Projeto console em C#/.NET 8 para demonstrar:
- Orientação a objetos;
- Encapsulamento;
- Herança (`Aluno` herda de `Pessoa`);
- Tratamento de exceções e validação;
- CRUD (Create, Read, Update, Delete) em repositório em memória.

## Executar

```bash
dotnet restore
dotnet build
dotnet run
```

O armazenamento é em memória e reinicia quando o programa é encerrado. A persistência relacional é representada separadamente pelo script SQL Server em `database/01_fitlife_schema.sql`.
