# TaskFlow — Automação de organização de tarefas com n8n

## 1. Problema
Tarefas anotadas sem uma classificação clara podem ser esquecidas ou executadas fora de ordem. O TaskFlow reduz esse problema ao receber uma tarefa e classificar automaticamente sua prioridade de acordo com a proximidade do prazo.

## 2. Solução
Um formulário n8n recebe **Tarefa**, **Prazo** e **Descrição**. Um nó Code valida os dados, calcula quantos dias faltam e define a prioridade. Um nó Form apresenta o resultado ao usuário.

### Regras de prioridade
| Prazo | Prioridade | Orientação |
|---|---|---|
| Vencida, hoje ou até 3 dias | Alta | Resolver/priorizar imediatamente |
| De 4 a 7 dias | Média | Planejar a execução nos próximos dias |
| Mais de 7 dias | Baixa | Agendar um momento para começar |

## 3. Fluxo
```mermaid
flowchart TD
    A[Form Trigger: recebe tarefa e prazo] --> B[Code: valida dados e calcula dias]
    B --> C{Dias restantes}
    C -->|0 a 3 ou vencida| D[Prioridade Alta]
    C -->|4 a 7| E[Prioridade Média]
    C -->|Mais de 7| F[Prioridade Baixa]
    D --> G[Form: exibe resultado]
    E --> G
    F --> G
```

## 4. Arquivos
- `workflow/taskflow-n8n.json`: fluxo exportável para importar no n8n.
- `tests/classification.test.js`: testes automatizados das regras de prioridade.
- `docs/validacao-e-implantacao.md`: roteiro de validação e implantação.

## 5. Como importar e executar
1. Abra sua instância n8n.
2. Vá em **Workflows → Import from File**.
3. Selecione `workflow/taskflow-n8n.json`.
4. Salve o workflow.
5. Abra o nó **Receber tarefa** e use a URL de teste do formulário.
6. Clique em **Execute Workflow** e envie uma tarefa com prazo.
7. Confira a tela final com a prioridade calculada.
8. Para uso contínuo, publique/ative o workflow e use a Production URL do Form Trigger.

> Observação: a importação não exige credenciais externas. O workflow começa desativado; é necessário ativá-lo na instância n8n para produção.

## 6. Validação
Execute os testes locais com Node.js:
```bash
node tests/classification.test.js
```
Os testes cobrem tarefas vencidas, para hoje, em 3, 4, 7 e 8 dias.

## 7. Limitações conhecidas
Esta versão classifica e apresenta a tarefa no momento do envio; não mantém histórico permanente. Para uma próxima versão, pode-se adicionar persistência em n8n Data Tables ou Google Sheets. O teste de produção depende de importar e ativar o workflow em uma instância n8n real.

## 8. Resultado esperado
O usuário envia uma tarefa e recebe, sem cálculo manual, sua prioridade e uma orientação prática para agir.
