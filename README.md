# Sistema de Atividades Escolares - FullStack

## Descrição do Projeto

Sistema FullStack para gerenciamento de atividades escolares por professores. Permite o cadastro de professores, criação de turmas e registro de atividades para cada turma.

O sistema integra um **backend em Node.js** com um **frontend em HTML, CSS e JavaScript puro**, facilitando o controle acadêmico de forma simples e funcional.

Projeto desenvolvido para praticar a integração entre uma API REST e uma interface web.

---

## Prints das Telas

### Login e Cadastro

| Tela de Login | Tela de Cadastro |
|:-------------:|:----------------:|
| ![Tela Login](./assets/login.png) | ![Tela Cadastro](./assets/cadastro.png) |

### Funcionamento do Sistema

| Tela Home | Cadastro de Turma |
|:---------:|:-----------------:|
| ![Tela Home](./assets/home.png) | ![Cadastro Turma](./assets/cadastroTurma.png) |

| Tela de Atividades | Cadastro de Atividade |
|:------------------:|:---------------------:|
| ![Tela Atividades](./assets/atividades.png) | ![Cadastro Atividade](./assets/cadastroAtividade.png) |

---

## Diagrama Entidade-Relacionamento (DER)

![Diagrama Entidade-Relacionamento](./assets/der.png)

---

## Requisitos de Infraestrutura

### Ambiente de Desenvolvimento

**IDE recomendada**
- VS Code

### Banco de Dados

**SGBD**
- MariaDB

### Servidor de Aplicação

**Back-end**
- Node.js
- npm

---

## Tecnologias Utilizadas

### Back-end
- Node.js
- Express 4.18
- MySQL2 3.9
- CORS 2.8
- Nodemon 3.0

### Front-end
- HTML5
- CSS3
- JavaScript ES6+

### Ferramentas
- VS Code
- MariaDB
- Google Chrome

---

## Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/LeticiaDoffSottaSouza/Escola_Avaliacao.git
```

### 2. Acesse a pasta do back-end

```bash
cd sistema-atividades/api
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor em modo de desenvolvimento

```bash
npm run dev
```
