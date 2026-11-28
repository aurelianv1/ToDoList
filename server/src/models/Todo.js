// Modelul Mongoose: descrie cum arată un document "Todo" în MongoDB.
import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
  },
  { timestamps: true } // adaugă automat createdAt și updatedAt
);

export const Todo = mongoose.model("Todo", todoSchema);
