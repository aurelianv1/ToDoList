// Punctul de pornire al serverului Node.js.
import mongoose from "mongoose";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

const MONGODB_URI = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/todo-app";
const PORT = Number(process.env.PORT ?? 4000);

// 1. Ne conectăm la MongoDB
await mongoose.connect(MONGODB_URI);
console.log("✅ Conectat la MongoDB");

// 2. Pornim serverul GraphQL
const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, { listen: { port: PORT } });

console.log(`🚀 Server GraphQL pornit la ${url}`);
