# Plano e Casos de Teste — Orion PDV (Fase 3)

## 1. Objetivo
Validar as funcionalidades implementadas na aplicação **Orion PDV** (React + `localStorage`), garantindo integridade nas regras de negócio (controle de estoque, descontos, cálculo de troco, cancelamento com estorno, persistência de dados e responsividade em diferentes tamanhos de tela).

## 2. Escopo e Critérios de Aceitação
* **Critério geral:** Nenhuma operação deve gerar saldo de estoque negativo, total de venda negativo ou perda indevida de dados ao recarregar a página.
* **Ambiente:** Navegador desktop e redimensionamento de janela (desktop, tablet e mobile).
* **Status possíveis:** `Pendente` | `Passou` | `Falhou`.

## 3. Casos de Teste

| ID | Módulo / Funcionalidade | Pré-condição | Passos de Execução | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CT-01** | **Abertura de Caixa / Login** | Usuário na tela inicial sem sessão ativa. | 1. Deixar nome vazio e clicar em *Abrir Frente de Caixa*.<br>2. Informar nome válido (ex.: `Luis Antonio`), selecionar `CAIXA-01` e confirmar. | 1. Exibe mensagem de erro pedindo mínimo de 2 caracteres.<br>2. Abre a frente de caixa exibindo `CAIXA-01` e o nome do operador no topo. | `Pendente` |
| **CT-02** | **Cadastro de Produto** | Operador logado na aba *Produtos & Estoque*. | 1. Preencher código, nome, preço e estoque inicial válidos e clicar em *Cadastrar Produto*.<br>2. Tentar cadastrar outro produto com o mesmo código. | 1. Produto aparece na tabela de catálogo e fica disponível no PDV.<br>2. Sistema bloqueia código duplicado e exibe alerta de erro. | `Pendente` |
| **CT-03** | **Ajuste de Estoque (+5 e Direto)** | Produto cadastrado no catálogo. | 1. Clicar em `+5` na linha do produto.<br>2. Clicar em *Ajustar* e informar uma nova quantidade inteira (ex.: `10`). | 1. Estoque aumenta em 5 unidades.<br>2. Estoque passa a exibir exatamente `10 un.` com persistência. | `Pendente` |
| **CT-04** | **Busca e Bip por Código no PDV** | Produto com estoque > 0 cadastrado. | 1. Digitar o código exato do produto no campo de busca e pressionar `Enter`.<br>2. Digitar um código inexistente e pressionar `Enter`. | 1. Item é adicionado ao carrinho e o campo de busca é limpo.<br>2. Exibe mensagem informando que nenhum produto foi encontrado. | `Pendente` |
| **CT-05** | **Controle de Quantidade e Limite de Estoque** | Item adicionado ao carrinho. | 1. Clicar em `+` até tentar ultrapassar o estoque disponível.<br>2. Clicar em `-` até zerar a quantidade do item. | 1. Bloqueia quantidade acima do estoque e exibe aviso.<br>2. Remove o item do carrinho ao chegar a 0. | `Pendente` |
| **CT-06** | **Desconto Percentual (%) e em Valor (R$)** | Carrinho com itens (ex.: subtotal `R$ 100,00`). | 1. Selecionar *Percentual (%)*, digitar `10` e conferir o total.<br>2. Trocar para *Valor (R$)*, digitar `15` e conferir o total.<br>3. Clicar em *Limpar desconto*. | 1. Desconto de `R$ 10,00` e total de `R$ 90,00`.<br>2. Desconto de `R$ 15,00` e total de `R$ 85,00`.<br>3. Campo de desconto é limpo e total volta ao subtotal. | `Pendente` |
| **CT-07** | **Validação de Desconto Inválido** | Carrinho com subtotal `R$ 50,00`. | 1. Informar desconto negativo (`-5`).<br>2. Informar percentual maior que `100` (`120`) ou valor maior que o subtotal (`60`) e clicar em *Finalizar Venda*. | Sistema impede a finalização da venda e exibe mensagem de erro clara. | `Pendente` |
| **CT-08** | **Pagamento em Dinheiro e Cálculo de Troco** | Carrinho com total `R$ 40,00`. | 1. Escolher forma de pagamento *Dinheiro*.<br>2. Informar valor recebido menor que o total (`30`) e tentar finalizar.<br>3. Informar valor recebido maior (`50`) e finalizar. | 1. Exibe erro de valor insuficiente.<br>2. Conclui a venda com troco de `R$ 10,00`, registra no histórico e baixa o estoque. | `Pendente` |
| **CT-09** | **Comprovante, Resumo por Pagamento e Cancelamento com Estorno** | Ao menos 1 venda concluída no histórico. | 1. Abrir a aba *Vendas* e clicar em *Ver itens* na venda.<br>2. Conferir operador, caixa, subtotal, desconto e resumo por pagamento.<br>3. Clicar em *Cancelar Venda e Estornar Estoque* e voltar em *Produtos & Estoque*. | 1. Comprovante exibe todos os dados da venda.<br>2. Venda muda para `CANCELADA`, sai do faturamento ativo e devolve as unidades ao estoque. | `Pendente` |
| **CT-10** | **Persistência (`localStorage`) e Responsividade** | Vendas e alterações de estoque realizadas. | 1. Recarregar a página (`F5`).<br>2. Redimensionar a janela do navegador de largura ampla para telas estreitas (`1024px`, `640px`, `400px`). | 1. Produtos, estoque e histórico permanecem salvos.<br>2. Layout ajusta colunas, botões e tabelas sem quebra ou rolagem horizontal indesejada. | `Pendente` |

## 4. Registro de Defeitos e Correções
* *(Preencher caso algum teste falhe durante a execução e registre o que foi corrigido antes do commit final.)*
  * **Defeito:** —
  * **Correção:** —