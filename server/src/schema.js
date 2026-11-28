export const typeDefs = `#graphql
  type Todo {
    id: ID!
    text: String!
    done: Boolean!
    createdAt: String!
  }

  type Query {
    todos: [Todo!]!
  }

  type Mutation {
    addTodo(text: String!): Todo!
    toggleTodo(id: ID!): Todo
    deleteTodo(id: ID!): ID
  }
`;
