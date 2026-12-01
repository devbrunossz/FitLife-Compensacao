using System;
using System.Collections.Generic;
using System.Linq;

namespace FitLifeAcademia;

// Classe-base abstrata: demonstra herança e reutilização de atributos.
public abstract class Pessoa
{
    public int Id { get; private set; }
    public string Nome { get; private set; }
    public string Email { get; private set; }

    protected Pessoa(int id, string nome, string email)
    {
        if (string.IsNullOrWhiteSpace(nome)) throw new ArgumentException("O nome é obrigatório.", nameof(nome));
        if (string.IsNullOrWhiteSpace(email) || !email.Contains('@')) throw new ArgumentException("Informe um e-mail válido.", nameof(email));
        Id = id;
        Nome = nome.Trim();
        Email = email.Trim().ToLowerInvariant();
    }

    public void AtualizarContato(string nome, string email)
    {
        if (string.IsNullOrWhiteSpace(nome)) throw new ArgumentException("O nome é obrigatório.");
        if (string.IsNullOrWhiteSpace(email) || !email.Contains('@')) throw new ArgumentException("Informe um e-mail válido.");
        Nome = nome.Trim();
        Email = email.Trim().ToLowerInvariant();
    }
}

// Aluno herda os dados comuns de Pessoa.
public sealed class Aluno : Pessoa
{
    public string Objetivo { get; private set; }
    public Aluno(int id, string nome, string email, string objetivo) : base(id, nome, email)
    {
        if (string.IsNullOrWhiteSpace(objetivo)) throw new ArgumentException("O objetivo do aluno é obrigatório.");
        Objetivo = objetivo.Trim();
    }
    public void AtualizarObjetivo(string objetivo)
    {
        if (string.IsNullOrWhiteSpace(objetivo)) throw new ArgumentException("O objetivo não pode ficar vazio.");
        Objetivo = objetivo.Trim();
    }
    public override string ToString() => $"#{Id} — {Nome} | {Email} | Objetivo: {Objetivo}";
}

public interface IRepository<T> where T : Pessoa
{
    void Adicionar(T entidade);
    T? ObterPorId(int id);
    IReadOnlyCollection<T> Listar();
    void Atualizar(T entidade);
    bool Remover(int id);
}

// Repositório em memória para demonstrar CRUD sem depender de servidor externo.
public sealed class AlunoRepository : IRepository<Aluno>
{
    private readonly Dictionary<int, Aluno> _alunos = new();
    public void Adicionar(Aluno aluno)
    {
        if (_alunos.ContainsKey(aluno.Id)) throw new InvalidOperationException("Já existe um aluno com esse ID.");
        if (_alunos.Values.Any(a => a.Email.Equals(aluno.Email, StringComparison.OrdinalIgnoreCase)))
            throw new InvalidOperationException("Já existe um aluno com esse e-mail.");
        _alunos.Add(aluno.Id, aluno);
    }
    public Aluno? ObterPorId(int id) => _alunos.GetValueOrDefault(id);
    public IReadOnlyCollection<Aluno> Listar() => _alunos.Values.OrderBy(a => a.Id).ToList().AsReadOnly();
    public void Atualizar(Aluno aluno)
    {
        if (!_alunos.ContainsKey(aluno.Id)) throw new KeyNotFoundException("Aluno não encontrado para atualização.");
        if (_alunos.Values.Any(a => a.Id != aluno.Id && a.Email.Equals(aluno.Email, StringComparison.OrdinalIgnoreCase)))
            throw new InvalidOperationException("O e-mail já está sendo utilizado por outro aluno.");
        _alunos[aluno.Id] = aluno;
    }
    public bool Remover(int id) => _alunos.Remove(id);
}

public static class Program
{
    public static void Main()
    {
        Console.WriteLine("=== FitLife | Demonstração de Programação Aplicada em .NET ===\n");
        IRepository<Aluno> repositorio = new AlunoRepository();

        try
        {
            // CREATE
            var aluno = new Aluno(1, "Ana Souza", "ana@email.com", "Condicionamento físico");
            repositorio.Adicionar(aluno);
            Console.WriteLine("CREATE: aluno cadastrado.");

            // READ
            Console.WriteLine("\nREAD: alunos cadastrados:");
            foreach (var item in repositorio.Listar()) Console.WriteLine(item);

            // UPDATE
            aluno.AtualizarObjetivo("Fortalecimento e saúde");
            aluno.AtualizarContato("Ana Souza", "ana.souza@email.com");
            repositorio.Atualizar(aluno);
            Console.WriteLine("\nUPDATE: cadastro atualizado.");
            Console.WriteLine(repositorio.ObterPorId(1));

            // DELETE
            var removido = repositorio.Remover(1);
            Console.WriteLine($"\nDELETE: registro removido? {removido}.");

            // Tratamento de exceção: demonstra validação de dados.
            try
            {
                _ = new Aluno(2, "", "email-invalido", "Saúde");
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine($"\nVALIDAÇÃO / EXCEÇÃO TRATADA: {ex.Message}");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Ocorreu um erro na demonstração: {ex.Message}");
        }

        Console.WriteLine("\nDemonstração concluída. Pressione uma tecla para sair.");
        Console.ReadKey();
    }
}
