# Plano e Casos de Teste — Orion PDV

## Objetivo
Testar as telas e funções principais do sistema **Orion PDV** (em React + Vite, salvando no `localStorage`) para conferir se está tudo funcionando antes da entrega.

## O que foi testado
* Abertura de caixa (nome do operador e caixa)
* Cadastro e estoque de produtos
* Frente de caixa (buscar produto, adicionar no carrinho, troco e estoque)
* Histórico de vendas e comprovante

## Casos de Teste

| ID | O que testei | Como fiz | O que esperei | Resultado |
| :--- | :--- | :--- | :--- | :--- |
| **CT-01** | Abrir caixa sem nome | Deixei o nome vazio e cliquei em entrar | Não deixar entrar e avisar o erro | OK |
| **CT-02** | Abrir caixa válido | Digitei o nome e escolhi o caixa | Entrar no sistema e mostrar meu nome no topo | OK |
| **CT-03** | Buscar código e apertar Enter | Digitei `7891001` e apertei Enter | Colocar o item no carrinho e limpar a busca | OK |
| **CT-04** | Vender mais que o estoque | Tentei pegar mais unidades do que tinha no estoque | Bloquear e mostrar aviso de falta de estoque | OK |
| **CT-05** | Venda em dinheiro com troco | Finalizei uma venda e coloquei valor maior em dinheiro | Calcular o troco certo, salvar a venda e baixar o estoque | OK |
| **CT-06** | Ver venda salva e recarregar (`F5`) | Abri a aba de vendas, cliquei em ver itens e apertei F5 | Continuar mostrando a venda e os detalhes | OK |

## Problema encontrado
* Na hora de rodar o projeto deu erro de importação do `storageService.js`. Conferi a pasta `src/services`, criei o arquivo certo e voltou a funcionar.