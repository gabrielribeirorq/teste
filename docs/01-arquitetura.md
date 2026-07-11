# Arquitetura do Projeto

## Visão geral

A aplicação é organizada em duas partes principais:

- Frontend: responsável pela interface do usuário
- Backend: responsável pela regra de negócio e persistência

A comunicação entre elas ocorre por meio de uma API REST.

## Fluxo de uma requisição

1. O usuário interage com a interface Angular
2. O frontend envia uma requisição HTTP para o backend
3. O controller recebe a requisição
4. O service processa a regra de negócio
5. O repository acessa o banco de dados
6. O banco retorna os dados
7. A resposta volta ao frontend
8. A interface atualiza a tela

## Camadas do backend

- Controller: recebe as requisições HTTP
- Service: contém a lógica de negócio
- Repository: acessa os dados
- Entity: representa a tabela do banco
- DTO: transfere dados entre camadas
- Mapper: converte entidade em DTO e vice-versa
- Exception: trata erros personalizados

## Camadas do frontend

- Components: exibem a interface visual
- Services: fazem requisições à API
- Models: definem a estrutura dos dados
- Routes: controlam a navegação

## Por que essa arquitetura?

Essa estrutura separa responsabilidades, facilita manutenção, testa a aplicação de forma isolada e deixa o código mais claro para aprender.
