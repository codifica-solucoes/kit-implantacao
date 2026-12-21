# Plano de implantação

Documento único que o cliente e o time interno leem para saber o que vai acontecer, quando e quem decide. Preencha antes do kickoff e revise ao fim de cada fase.

## 1. Identificação

| Campo | Preencher |
| --- | --- |
| Cliente | |
| Produto e módulos contratados | |
| Responsável pela implantação | |
| Patrocinador no cliente | Quem aprova escopo, prazo e go-live |
| Ponto focal no cliente | Quem responde no dia a dia |
| Data do kickoff | |
| Go-live previsto | |

## 2. Objetivo em uma frase

Escreva o resultado que o cliente quer, não a lista de módulos. Exemplo: _"Fechar o mês financeiro no sistema novo, sem planilha paralela, a partir de março."_

## 3. Escopo

**Dentro do escopo**

- Módulos e processos que serão configurados
- Dados que serão migrados e de quais sistemas
- Integrações previstas
- Turmas de treinamento e quantidade de pessoas

**Fora do escopo**

- O que o cliente pode achar que está incluído, mas não está
- Personalizações que viram pedido de melhoria
- Migração de histórico anterior a uma data

Escrever o "fora do escopo" logo no início evita a maior parte das discussões de prazo depois.

## 4. Fases e marcos

| Marco | O que precisa estar pronto | Responsável | Data prevista |
| --- | --- | --- | --- |
| Kickoff | Plano aprovado, pontos focais definidos, agenda das fases | Implantação e cliente | |
| Levantamento | Processos mapeados e validados pelo cliente | Implantação | |
| Configuração | Sistema parametrizado conforme o levantamento | Implantação | |
| Migração de dados | Amostra validada e carga completa conferida | Cliente e implantação | |
| Treinamento | Todas as turmas treinadas, presença registrada | Implantação | |
| Homologação | Roteiro de testes executado e aceite assinado | Cliente | |
| Go-live | Sistema em uso real, plano de contingência pronto | Todos | |
| Operação assistida | 30 dias de acompanhamento e passagem para o suporte | Implantação e suporte | |

## 5. Papéis (RACI)

R = executa · A = aprova · C = é consultado · I = é informado

| Atividade | Implantação | Ponto focal | Patrocinador | Suporte |
| --- | --- | --- | --- | --- |
| Aprovar escopo e cronograma | C | C | A | I |
| Mapear processos | R | C | I | I |
| Preparar dados para migração | C | R | I | I |
| Configurar o sistema | R | C | I | I |
| Treinar usuários | R | C | I | I |
| Executar a homologação | C | R | A | I |
| Decidir o go-live | C | C | A | I |
| Atender chamados após a passagem | I | C | I | R |

## 6. Riscos conhecidos

| Risco | Chance | Impacto | O que fazer |
| --- | --- | --- | --- |
| Dados de origem incompletos ou duplicados | Alta | Alto | Pedir amostra na primeira semana e validar antes da carga |
| Ponto focal sem tempo para o projeto | Média | Alto | Combinar com o patrocinador horas semanais reservadas |
| Equipe resistente à troca de sistema | Média | Médio | Treinar primeiro os usuários-chave e usá-los como multiplicadores |
| Data de go-live presa a um evento do cliente | Média | Alto | Marcar a data de corte da homologação com folga de duas semanas |

## 7. Comunicação

- **Status semanal**: e-mail curto toda sexta, com o que andou, o que travou e o que o cliente precisa fazer.
- **Reunião de acompanhamento**: 30 minutos a cada 15 dias com o ponto focal.
- **Comitê com o patrocinador**: ao fim de cada fase ou quando um marco atrasar mais de uma semana.

## 8. Critério de sucesso

Defina antes como vai saber que a implantação deu certo. Exemplos:

- 80% dos usuários contratados usando o sistema 30 dias depois do go-live
- Nenhum chamado crítico aberto na passagem para o suporte
- Primeiro fechamento do mês feito no sistema novo
