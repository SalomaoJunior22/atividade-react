
# Minha Primeira Aplicação React

## Sobre o projeto

Este projeto foi desenvolvido como atividade prática de introdução ao React, utilizando Vite para criar a aplicação.

O objetivo é aprender os conceitos iniciais de JSX, componentes funcionais, reutilização de código e passagem de propriedades (Props).

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- CSS
- Vite

## Componentes desenvolvidos

- **Header:** apresenta o título e a identificação da aplicação.
- **Footer:** apresenta o rodapé da página.
- **Card:** recebe informações através de Props e exibe títulos e descrições.
- **Lista:** recebe um array de textos através de Props e utiliza o método `.map()` para renderizar os itens, com uma propriedade `key` para identificá-los.

## Organização do projeto

Os componentes foram organizados na pasta `src/components`, facilitando a organização e a reutilização dos códigos.

## Reflexão: JavaScript imperativo e React declarativo

A programação imperativa consiste em dizer ao computador passo a passo o que ele deve fazer para realizar determinada tarefa. No JavaScript puro, por exemplo, podemos manipular diretamente o DOM para criar, alterar ou remover elementos da página.

Já a programação declarativa, utilizada pelo React, consiste em descrever como queremos que a interface apareça. O React fica responsável por atualizar a tela conforme as informações e os estados da aplicação mudam.

O Virtual DOM é uma representação virtual da estrutura da página. Ele permite que o React compare a versão anterior da interface com a nova versão e identifique quais partes precisam ser atualizadas. Assim, evita alterações desnecessárias no DOM real e ajuda a otimizar o processo de atualização da interface.

## Como executar o projeto

1. Instale as dependências:

   `npm install`

2. Inicie o servidor:

   `npm run dev`

3. Abra no navegador o endereço indicado pelo Vite.

---

Projeto desenvolvido como atividade acadêmica de Introdução ao React — 2026.