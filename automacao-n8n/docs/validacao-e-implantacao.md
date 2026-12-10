# Validação e implantação

## Checklist de testes funcionais no n8n
- [ ] Importar o JSON sem erro.
- [ ] Abrir o formulário de teste.
- [ ] Enviar uma tarefa com prazo para hoje: deve retornar **Alta**.
- [ ] Enviar uma tarefa com prazo em 2 dias: deve retornar **Alta**.
- [ ] Enviar uma tarefa com prazo em 5 dias: deve retornar **Média**.
- [ ] Enviar uma tarefa com prazo em 10 dias: deve retornar **Baixa**.
- [ ] Verificar se o nome e a data aparecem corretamente na resposta.
- [ ] Testar um prazo passado: deve retornar **Alta** e orientação de atraso.

## Teste local das regras
Com Node.js instalado, na raiz do projeto:
```bash
node tests/classification.test.js
```
Resultado esperado: sete mensagens OK e a confirmação de que todos os testes passaram.

## Implantação
1. Importe `workflow/taskflow-n8n.json` na instância n8n.
2. Execute o formulário usando a URL de teste.
3. Após validar os cenários, salve e ative o workflow.
4. Use a Production URL do Form Trigger para receber cadastros reais.
5. Registre evidências com capturas de tela do editor mostrando os três nós conectados e da execução bem-sucedida.

## Evidências a anexar na entrega
- Print 1: workflow completo no editor n8n.
- Print 2: formulário preenchido com uma tarefa de teste.
- Print 3: resultado exibindo prioridade e orientação.
- Print 4: execução bem-sucedida no histórico do n8n.

**Importante:** os prints precisam ser capturados na instância n8n após a importação e execução. Um diagrama ou o arquivo JSON não substitui a evidência de execução em produção.
