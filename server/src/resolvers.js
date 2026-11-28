// Resolverii: funcțiile care execută efectiv fiecare query/mutation din schemă.
// Aici GraphQL se întâlnește cu MongoDB (prin Mongoose).
import { Todo } from "./models/Todo.js";

export const resolvers = {
  Query: {
    // Toate sarcinile, cele mai noi primele
    // .exec() întoarce un Promise adevărat (Mongoose nu permite executarea de două ori a aceluiași query)
    todos: () => Todo.find().sort({ createdAt: -1 }).exec(),
  },

  Mutation: {
    addTodo: (_parent, { text }) => Todo.create({ text }),

    toggleTodo: async (_parent, { id }) => {
      const todo = await Todo.findById(id);
      if (!todo) return null;
      todo.done = !todo.done;
      return todo.save();
    },

    deleteTodo: async (_parent, { id }) => {
      const sters = await Todo.findByIdAndDelete(id);
      return sters ? id : null;
    },
  },

  // Mongoose ține data ca obiect Date; o trimitem ca text ISO.
  Todo: {
    createdAt: (todo) => todo.createdAt.toISOString(),
  },
};
