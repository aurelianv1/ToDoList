# Aplicație To-Do: React + GraphQL + Node.js + MongoDB

```
todo-app/
├── server/                 ← Node.js + GraphQL (Apollo Server) + MongoDB (Mongoose)
│   ├── .env.example
│   └── src/
│       ├── index.js        ← pornește serverul și conexiunea la MongoDB
│       ├── schema.js       ← schema GraphQL (ce date și operații există)
│       ├── resolvers.js    ← funcțiile care execută operațiile
│       └── models/Todo.js  ← modelul documentului în MongoDB
└── client/                 ← React (Vite) + Apollo Client
    └── src/
        ├── main.jsx        ← pornește React și clientul Apollo
        ├── graphql.js      ← query-urile și mutațiile trimise la server
        ├── App.jsx         ← componentele interfeței
        └── App.css
```

## De ce ai nevoie

- **Node.js** versiunea 20 sau mai nouă: https://nodejs.org
- **MongoDB**, una dintre variante:
  - local: MongoDB Community Server (https://www.mongodb.com/try/download/community)
  - sau gratuit în cloud: MongoDB Atlas (https://www.mongodb.com/atlas), de unde copiezi „connection string”-ul
  - sau cu Docker, fără instalare:
    ```bash
    docker run -d --name todo-mongo -p 127.0.0.1:27017:27017 -v todo-mongo-data:/data/db mongo:8
    ```
    (data viitoare îl pornești cu `docker start todo-mongo`)

## Pornire

### 1. Serverul

```bash
cd server
npm install
cp .env.example .env     # pe Windows: copy .env.example .env
npm run dev
```

Dacă folosești Atlas, pune connection string-ul tău în `.env` la `MONGODB_URI`.

Ar trebui să vezi:
```
✅ Conectat la MongoDB
🚀 Server GraphQL pornit la http://localhost:4000/
```

Deschide http://localhost:4000 în browser: vei vedea Apollo Sandbox, unde poți încerca query-uri direct, de exemplu:

```graphql
mutation { addTodo(text: "Prima mea sarcină") { id text done } }
```

### 2. Interfața (într-un al doilea terminal)

```bash
cd client
npm install
npm run dev
```

Deschide adresa afișată (de obicei http://localhost:5173).

## Exerciții după ce merge

1. Adaugă un buton „Șterge sarcinile terminate” (o nouă mutație `clearDone` în schemă + resolver).
2. Adaugă filtre: Toate / Active / Terminate (doar în React, cu `useState`).
3. Permite editarea textului unei sarcini (mutația `updateTodo(id, text)`).
4. Adaugă un câmp `prioritate` în model, schemă și interfață.
