# CRUD de Usuários com Angular e Spring Boot

Este projeto é uma aplicação full stack didática para ensinar, de forma prática e completa, como construir um CRUD de usuários com:

- Backend em Java 21 + Spring Boot
- Frontend em Angular 20 + TypeScript
- Banco H2 em memória
- Testes automatizados
- Documentação em Markdown

## Objetivo

Ensinar, de forma simples e progressiva, como implementar:

- Criar usuário
- Listar usuários
- Buscar usuário por ID
- Atualizar usuário
- Excluir usuário

## Arquitetura

- Frontend consome a API REST do backend via HTTP
- Backend expõe endpoints REST com validações e tratamento de erros
- Dados são persistidos em banco H2 em memória
- O fluxo é: Frontend → Controller → Service → Repository → Banco → Resposta → Frontend

## Tecnologias

### Backend
- Java 21
- Spring Boot 3.4
- Spring Web
- Spring Data JPA
- Spring Validation
- H2 Database
- Maven

### Frontend
- Angular 20
- TypeScript
- Componentes standalone
- Forms
- HttpClient

## Estrutura do projeto

```text
backend/
  src/main/java/com/example/usuariosapi/
    controller/
    service/
    repository/
    entity/
    dto/
    mapper/
    exception/
  src/main/resources/
  src/test/java/com/example/usuariosapi/

frontend/
  src/app/
    features/usuarios/
    shared/

docs/
```

## Como executar

### Backend

```bash
cd backend
mvn spring-boot:run
```

A API ficará disponível em:
- http://localhost:8080/usuarios

### Frontend

```bash
cd frontend
npm install
npm start
```

O frontend ficará disponível em:
- http://localhost:4200

## Testes

### Backend

```bash
cd backend
mvn test
```

## Documentação

A documentação completa está na pasta docs/.

## Melhorias futuras

- Adicionar autenticação
- Implementar paginação
- Adicionar filtro e busca
- Melhorar layout com design system
- Adicionar testes de frontend
