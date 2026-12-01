# Planejamento Ágil — FitLife

## 1. Contexto do projeto

O FitLife é um projeto acadêmico de aplicativo para academia. A proposta é permitir que um aluno consulte informações básicas, organize treinos e visualize uma agenda demonstrativa. O escopo foi mantido simples para ser viável como projeto de compensação de faltas.

## 2. Objetivo

Construir um protótipo mobile de academia, documentar conceitos de orientação a objetos em C# e propor um banco de dados relacional que represente alunos, instrutores, treinos, exercícios e agendamentos.

## 3. Papéis do Scrum

- **Product Owner:** representa as necessidades do aluno/usuário e prioriza o backlog. Em um trabalho individual, esse papel pode ser exercido pelo próprio estudante.
- **Scrum Master:** ajuda a organizar o processo, identifica impedimentos e acompanha a aplicação do Scrum. Em um trabalho individual, o estudante pode acumular esse papel para fins didáticos.
- **Developers:** responsáveis por analisar, projetar, programar, testar e documentar. Neste protótipo, o estudante desenvolve as atividades.

## 4. Product Backlog

| ID | História / requisito | Prioridade | Critério de aceite |
|---|---|---|---|
| PB01 | Como aluno, quero visualizar uma tela inicial | Alta | A tela inicial apresenta boas-vindas e resumo dos treinos |
| PB02 | Como aluno, quero cadastrar um treino | Alta | Nome e objetivo são obrigatórios e o item aparece na lista |
| PB03 | Como aluno, quero consultar meus treinos | Alta | A lista mostra nome, objetivo, dias e exercícios |
| PB04 | Como aluno, quero editar um treino | Média | A alteração aparece na lista após salvar |
| PB05 | Como aluno, quero excluir um treino | Média | O app solicita confirmação e remove o item |
| PB06 | Como aluno, quero consultar uma agenda semanal | Média | A tela exibe dias, horários e atividades demonstrativas |
| PB07 | Como aluno, quero editar meu nome de exibição | Baixa | O nome atualizado aparece na tela inicial |
| PB08 | Como responsável técnico, quero modelar os dados | Alta | O script contém tabelas, PKs, FKs e restrições |
| PB09 | Como desenvolvedor, quero demonstrar CRUD e POO em C# | Alta | O console demonstra criar, consultar, atualizar e excluir aluno |
| PB10 | Como equipe, queremos registrar o processo | Média | Este documento descreve backlog, sprints e critérios |

## 5. Planejamento de Sprints

### Sprint 1 — Estrutura e experiência mobile
- Criar projeto Expo e configurar dependências.
- Construir navegação entre Início, Treinos, Agenda e Perfil.
- Critério de conclusão: o aplicativo inicia e permite navegar pelas telas.

### Sprint 2 — Cadastro e persistência local
- Implementar cadastro, edição, listagem e exclusão de treinos.
- Persistir a lista no armazenamento local do dispositivo.
- Critério de conclusão: operações CRUD funcionam e os dados continuam disponíveis após reabrir o app no mesmo dispositivo.

### Sprint 3 — Orientação a objetos em .NET
- Criar classe-base Pessoa e classe derivada Aluno.
- Aplicar encapsulamento com propriedades privadas para alteração controlada.
- Criar repositório com operações CRUD.
- Tratar dados inválidos e duplicidade com exceções.
- Critério de conclusão: o console demonstra as operações e trata um caso inválido.

### Sprint 4 — Banco de dados e documentação
- Criar modelo relacional e script SQL Server.
- Documentar papéis, backlog, sprints e critérios de aceite.
- Revisar os componentes e preparar evidências reais.
- Critério de conclusão: os arquivos estão organizados e as instruções de execução foram revisadas.

## 6. Eventos Scrum

- **Sprint Planning:** selecionar itens do Product Backlog para a Sprint e definir objetivo.
- **Daily Scrum:** breve acompanhamento diário do que foi feito, do próximo passo e de impedimentos. Em trabalho individual, pode ser registrado como diário de desenvolvimento.
- **Sprint Review:** demonstrar o incremento concluído e verificar se atende aos critérios de aceite.
- **Sprint Retrospective:** registrar o que funcionou, o que pode melhorar e uma ação de melhoria para a próxima Sprint.

## 7. Definition of Done (Definição de Pronto)

Um item é considerado concluído quando:

1. O requisito está implementado conforme o escopo definido.
2. O código está organizado e possui nomes compreensíveis.
3. O fluxo principal foi executado manualmente.
4. As validações e mensagens de erro pertinentes foram verificadas.
5. A documentação correspondente foi atualizada.
6. Não há credenciais ou dados pessoais indevidos nos arquivos publicados.

## 8. Riscos e ações preventivas

| Risco | Impacto | Ação preventiva |
|---|---|---|
| Falta de tempo para executar todos os componentes | Alto | Priorizar os critérios essenciais e registrar limitações |
| Incompatibilidade de versões do Expo/Node | Médio | Usar Node LTS e seguir as dependências declaradas |
| SQL Server indisponível | Médio | Executar o script em instância de teste e guardar evidência do resultado |
| Escopo maior que o prazo | Alto | Manter o app como protótipo acadêmico e evitar recursos não solicitados |
| Perda de dados locais | Médio | Explicar que AsyncStorage é armazenamento local e não substitui backup |

## 9. Resultado esperado

Ao final, espera-se obter um protótipo mobile com gerenciamento local de treinos, uma demonstração C# dos conceitos de POO e CRUD, um script SQL Server com modelo relacional e documentação do processo Scrum.

## 10. Limitações conhecidas

O protótipo mobile não possui autenticação real, backend, sincronização entre dispositivos nem integração com academias. O CRUD em C# usa armazenamento em memória para demonstrar os conceitos solicitados. O script SQL é um artefato separado de modelagem; a integração entre app, API .NET e SQL Server não faz parte desta versão inicial.
