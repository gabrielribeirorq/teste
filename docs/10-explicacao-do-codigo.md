# Explicação do Código

## Backend

- A entidade Usuario representa a tabela no banco
- O repository fornece operações de persistência
- O service centraliza a lógica de negócio
- O controller expõe a API REST
- O mapper converte entre entidade e DTO
- O handler global captura exceções

## Frontend

- O service encapsula as chamadas HTTP
- O componente lista os usuários e controla o formulário
- Os dados são enviados ao backend e a tela é atualizada
