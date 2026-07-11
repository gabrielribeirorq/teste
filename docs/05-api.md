# API REST

## Endpoints

### GET /usuarios
Retorna todos os usuários.

### GET /usuarios/{id}
Retorna um usuário específico.

### POST /usuarios
Cria um novo usuário.

### PUT /usuarios/{id}
Atualiza um usuário existente.

### DELETE /usuarios/{id}
Remove um usuário.

## Exemplos

### POST /usuarios
Request:

```json
{
  "nome": "Ana",
  "email": "ana@email.com",
  "telefone": "11999999999",
  "idade": 30
}
```

Response:

```json
{
  "id": 1,
  "nome": "Ana",
  "email": "ana@email.com",
  "telefone": "11999999999",
  "idade": 30
}
```
