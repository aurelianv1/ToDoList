import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_TODOS, ADD_TODO, TOGGLE_TODO, DELETE_TODO } from "./graphql.js";

// După fiecare modificare, cerem din nou lista de la server.
const refetch = { refetchQueries: [GET_TODOS] };

// Formularul de adăugare: o componentă cu propriul state (textul scris).
function TodoForm() {
  const [text, setText] = useState("");
  const [addTodo, { loading }] = useMutation(ADD_TODO, refetch);

  async function handleSubmit(e) {
    e.preventDefault(); // oprește reîncărcarea paginii
    if (!text.trim()) return;
    await addTodo({ variables: { text } });
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ce ai de făcut?"
      />
      <button type="submit" disabled={loading}>Adaugă</button>
    </form>
  );
}

// Un singur rând din listă. Primește sarcina prin props.
function TodoItem({ todo }) {
  const [toggleTodo] = useMutation(TOGGLE_TODO);
  const [deleteTodo] = useMutation(DELETE_TODO, refetch);

  return (
    <li className={todo.done ? "done" : ""}>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => toggleTodo({ variables: { id: todo.id } })}
        />
        <span>{todo.text}</span>
      </label>
      <button
        className="delete"
        onClick={() => deleteTodo({ variables: { id: todo.id } })}
        aria-label={`Șterge „${todo.text}”`}
      >
        ✕
      </button>
    </li>
  );
}

// Componenta principală: încarcă lista și o afișează.
export default function App() {
  const { data, loading, error } = useQuery(GET_TODOS);

  const todos = data?.todos ?? [];
  const ramase = todos.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>Lista mea de sarcini</h1>
      <TodoForm />

      {loading && <p className="info">Se încarcă…</p>}
      {error && <p className="error">Eroare: {error.message}</p>}

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>

      {todos.length > 0 && (
        <p className="info">{ramase} din {todos.length} rămase</p>
      )}
    </main>
  );
}
