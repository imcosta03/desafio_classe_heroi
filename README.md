# Projeto: Classes de um Jogo em JavaScript

## Descrição
Este projeto tem como objetivo praticar conceitos fundamentais de programação em **JavaScript**, como:
- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisão
- Funções
- Classes e Objetos

O desafio consiste em criar uma classe genérica que represente um **herói de uma aventura**, com propriedades e métodos específicos.

---

## Objetivo
Criar uma classe `Heroi` que possua as seguintes propriedades:
- `nome`
- `idade`
- `tipo` (ex: guerreiro, mago, monge, ninja)

além disso, deve ter um método chamado atacar que deve atender os seguientes requisitos:

- exibir a mensagem: "o {tipo} atacou usando {ataque}")
- aonde o {tipo} deve ser concatenando o tipo que está na propriedade da classe
- e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo:


## Saída

Ao final deve se exibir uma mensagem:

- "o {tipo} atacou usando {ataque}"
  ex: mago atacou usando magia
  guerreiro atacou usando espada

## Como Executar
- Crie um arquivo script.js.
- Copie o código acima para dentro do arquivo.
- Execute no terminal com: node script.js

## Conceitos Utilizados
- Classes e Objetos: para estruturar os heróis.
- Constructor: inicializa propriedades (nome, idade, tipo).
- Estruturas de decisão: escolha do ataque com base no tipo.
- Laços de repetição: forEach para percorrer todos os heróis.
- Template literals: interpolação de variáveis com `O ${this.tipo} ...`.
