# Fundamentos de JavaScript e Node.js para back-end

Exercícios progressivos de JavaScript, cada um introduzindo um conceito novo. A ideia é que cada pasta resolva um problema um pouco maior que a anterior, em vez de acumular teoria sem aplicação.

Este repositório é a base de fundamentos. A aplicação desses conceitos em um sistema completo está em **[sistema-veterinario](https://github.com/HenriqueNunes-F/sistema-veterinario)** — API REST em Node.js e Express.

## Exercícios

| Pasta | O que resolve | Conceitos |
|---|---|---|
| `01-imc` | Calculadora de IMC | Variáveis, tipos primitivos, operadores e condicionais |
| `02-carrinho` | Carrinho de compras com total | Arrow functions, `reduce`, objetos |
| `03-filmes` | Busca em catálogo de filmes | `map`, `filter` e `find` em arrays |
| `04-cep` | Consulta de endereço pelo CEP | `async/await`, `fetch`, API externa (ViaCEP) e tratamento de erro |

## Como rodar

Cada pasta é independente e roda direto no Node, sem dependências:

```bash
cd 01-imc
node index.js
```

## O que aprendi em cada etapa

- **01-imc** — a diferença entre declarar e atribuir, e por que tipo importa em uma linguagem dinâmica.
- **02-carrinho** — `reduce` resolve em uma linha o que eu estava fazendo com laço e variável acumuladora.
- **03-filmes** — escolher entre `map`, `filter` e `find` é escolher o que você quer de volta: outra lista, uma lista menor, ou um item.
- **04-cep** — código assíncrono não é código paralelo. E toda chamada externa pode falhar, então tratamento de erro não é opcional.

## Próximo passo

A continuação natural destes exercícios está no [sistema-veterinario](https://github.com/HenriqueNunes-F/sistema-veterinario): modelagem de domínio com classes, camada de serviços, servidor HTTP nativo, API com Express e schema MySQL.

---

**Henrique Nunes Fonseca** — desenvolvedor back-end júnior, Curitiba/PR
[LinkedIn](https://www.linkedin.com/in/henrique-nunes-48099322a)
