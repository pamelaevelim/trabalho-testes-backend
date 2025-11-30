# SENAI Bank – Plano de Testes e Documentação

Este repositório contém o projeto utilizado para validar a qualidade da API **SENAI Bank**, com foco em garantir integridade de dados, cobertura de testes e tratamento correto de erros.

A API simula um sistema bancário simples, permitindo transferências entre usuários. Antes de implementar os testes, elaboramos um **Plano de Testes** com os cenários necessários.

---

# 📌 Funcionalidades da API

* Consultar saldo
* Transferir valores entre usuários
* Retorno estruturado
* Tratamento de erros para cenários negativos

---

#  Plano de Testes 

A seguir estão os cenários obrigatórios exigidos no trabalho.

## ✔ Cenário 1 — Caminho Feliz (Positivo)

Uma transferência válida onde o saldo é descontado corretamente.

| ID | Nome                 | Pré-condição                    | Entrada                              | Passos                   | Resultado Esperado                      |
| -- | -------------------- | ------------------------------- | ------------------------------------ | ------------------------ | --------------------------------------- |
| 1  | Transferência válida | Alice saldo 1000, Bob saldo 500 | senderId=1, receiverId=2, amount=100 | Chamar transfer(1,2,100) | Sucesso; novo saldo Alice=900 e Bob=600 |

---

## ❌ Cenário 2 — Saldo Insuficiente

Tentar transferir mais do que existe na conta.

| ID | Nome               | Pré-condição     | Entrada                               | Passos                    | Resultado Esperado         |
| -- | ------------------ | ---------------- | ------------------------------------- | ------------------------- | -------------------------- |
| 2  | Saldo insuficiente | Alice saldo 1000 | senderId=1, receiverId=2, amount=2000 | Chamar transfer(1,2,2000) | Erro: "Saldo insuficiente" |

---

## ⚠️ Cenário 3 — Boundary (Valor Zero ou Negativo)

Testar limites inválidos.

| ID | Nome                   | Pré-condição | Entrada                              | Passos                   | Resultado Esperado     |
| -- | ---------------------- | ------------ | ------------------------------------ | ------------------------ | ---------------------- |
| 3  | Transferência zero     | —            | senderId=1, receiverId=2, amount=0   | Chamar transfer(1,2,0)   | Erro: "Valor inválido" |
| 4  | Transferência negativa | —            | senderId=1, receiverId=2, amount=-50 | Chamar transfer(1,2,-50) | Erro: "Valor inválido" |

---

## 🔍 Cenário 4 — Input Inválido (Usuário Não Existe)

Testes com IDs inexistentes.

| ID | Nome                 | Pré-condição          | Entrada                               | Passos                    | Resultado Esperado             |
| -- | -------------------- | --------------------- | ------------------------------------- | ------------------------- | ------------------------------ |
| 5  | Sender inexistente   | Usuário 99 não existe | senderId=99, receiverId=2, amount=100 | Chamar transfer(99,2,100) | Erro: "Usuário não encontrado" |
| 6  | Receiver inexistente | Usuário 77 não existe | senderId=1, receiverId=77, amount=50  | Chamar transfer(1,77,50)  | Erro: "Usuário não encontrado" |

---
