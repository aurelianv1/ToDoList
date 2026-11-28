import { Todo } from "./models/Todo.js";

export const resolvers = {
  Query: {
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

  Todo: {
    createdAt: (todo) => todo.createdAt.toISOString(),
  },
};
