# API de Tarefas e Livros — IPPD

Projeto acadêmico desenvolvido para a atividade prática incremental da disciplina **Introdução à Programação Paralela e Distribuída (IPPD)**.

A aplicação consiste em um sistema web para gerenciamento de tarefas e livros, composto por uma API REST desenvolvida com **NestJS** e uma interface frontend construída com **HTML, CSS e JavaScript**.

O projeto permite realizar operações de criação, consulta, atualização e exclusão de registros, utilizando arquivos JSON para persistência dos dados.

## Tecnologias utilizadas

### Backend
- Node.js
- NestJS
- TypeScript
- Class Validator
- Class Transformer
- Persistência em arquivos JSON

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API para comunicação com o backend

## Estrutura do projeto

```text
tarefa-ippd-nest/
├── src/
│   ├── books/
│   │   ├── dto/
│   │   ├── book.entity.ts
│   │   ├── books.controller.ts
│   │   ├── books.module.ts
│   │   └── books.service.ts
│   ├── tasks/
│   │   ├── dto/
│   │   ├── task.entity.ts
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   └── tasks.service.ts
│   ├── common/
│   │   └── json-file.repository.ts
│   ├── app.module.ts
│   └── main.ts
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── books.js
│   │   ├── main.js
│   │   └── tasks.js
│   └── index.html
├── .gitignore
├── nest-cli.json
├── package.json
├── tsconfig.build.json
└── tsconfig.json
```

## Funcionalidades

### Gerenciamento de tarefas (Tasks)

- Listagem de tarefas cadastradas.
- Consulta individual de tarefas.
- Cadastro de novas tarefas.
- Edição completa dos dados de uma tarefa.
- Atualização parcial de informações.
- Alteração do status de conclusão.
- Exclusão de tarefas.

Cada tarefa possui os seguintes atributos:
- `id`: identificador único.
- `title`: título da tarefa.
- `description`: descrição opcional.
- `completed`: indica se a tarefa foi concluída.
- `createdAt`: data de criação.
- `updatedAt`: data da última atualização.

### Gerenciamento de livros (Books)

- Listagem de livros cadastrados.
- Consulta individual de livros.
- Cadastro de novos livros.
- Edição completa dos dados de um livro.
- Atualização parcial de informações.
- Alteração do status de leitura.
- Exclusão de livros.

Cada livro possui os seguintes atributos:
- `id`: identificador único.
- `title`: título do livro.
- `author`: autor.
- `publishedYear`: ano de publicação (opcional).
- `read`: indica se o livro já foi lido.
- `createdAt`: data de criação.
- `updatedAt`: data da última atualização.

## API REST

A API disponibiliza as seguintes rotas para cada módulo:

| Método HTTP | Rota | Descrição |
|---|---|---|
| GET | `/tasks` | Lista todas as tarefas |
| GET | `/tasks/:id` | Consulta uma tarefa específica |
| POST | `/tasks` | Cadastra uma tarefa |
| PUT | `/tasks/:id` | Substitui os dados de uma tarefa |
| PATCH | `/tasks/:id` | Atualiza parcialmente uma tarefa |
| DELETE | `/tasks/:id` | Remove uma tarefa |
| GET | `/books` | Lista todos os livros |
| GET | `/books/:id` | Consulta um livro específico |
| POST | `/books` | Cadastra um livro |
| PUT | `/books/:id` | Substitui os dados de um livro |
| PATCH | `/books/:id` | Atualiza parcialmente um livro |
| DELETE | `/books/:id` | Remove um livro |

## Instalação e execução

### Pré-requisitos

- Node.js 20 ou superior.
- npm.

### 1. Clonar o repositório

```bash
git clone https://github.com/LyonFalcao/tarefa-ippd-nest.git
```

### 2. Acessar a pasta do projeto

```bash
cd tarefa-ippd-nest
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o backend

```bash
npm run start:dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

### 5. Executar o frontend

O frontend pode ser executado utilizando a extensão **Live Server** do Visual Studio Code.

Para isso:

1. Abra a pasta do projeto no Visual Studio Code.
2. Abra o arquivo `frontend/index.html`.
3. Clique com o botão direito no arquivo.
4. Selecione a opção **Open with Live Server**.

O navegador abrirá a interface da aplicação.

É necessário manter o backend em execução para que o frontend consiga consultar e manipular os dados.

## Persistência dos dados

Os registros são armazenados localmente em arquivos JSON:

- `data/tasks.json`
- `data/books.json`

O diretório `data/` e os arquivos correspondentes são criados automaticamente durante a execução da aplicação.

A persistência em arquivos permite que os dados permaneçam disponíveis mesmo após o encerramento e a reinicialização do servidor.

O diretório `data/` é ignorado pelo Git, evitando que os dados locais de execução sejam publicados no repositório.

## Validação e testes

Foram realizados testes das operações HTTP nos dois módulos, utilizando requisições ao backend.

As verificações contemplaram:

- Criação e consulta de tarefas e livros.
- Atualização completa utilizando `PUT`.
- Atualização parcial utilizando `PATCH`.
- Exclusão de registros utilizando `DELETE`.
- Verificação da persistência dos dados após reinicialização do servidor.
- Integração entre a interface frontend e a API REST.

Também foi utilizada validação dos dados recebidos pela API por meio do `ValidationPipe` do NestJS, com suporte às validações definidas nos DTOs.

## Autor

**Lyon da Rosa Falcão**

Repositório: [github.com/LyonFalcao/tarefa-ippd-nest](https://github.com/LyonFalcao/tarefa-ippd-nest)