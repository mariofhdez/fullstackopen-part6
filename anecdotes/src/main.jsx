import ReactDOM from "react-dom/client";
import { createStore } from "redux";

import anecdoteReducer, { createAnecdote, voteAnecdote } from "./reducers/anecdoteReducer";
import "./index.css";

const store = createStore(anecdoteReducer);

const addAnecdote = (e) => {
  e.preventDefault();
  const content = e.target.anecdote.value;
  console.log(content);
  e.target.anecdote.value = "";
  store.dispatch(createAnecdote(content));
};

const App = () => {
  return (
    <>
      <h2>Anecdotes</h2>
      <form onSubmit={addAnecdote}>
        <input type="text" name="anecdote" />
        <button type="submit">add</button>
      </form>
      <ul>
        {store.getState().sort((a, b) => {
          if (a.votes > b.votes) return -1
          if (a.votes < b.votes) return 1
          else return 0
        })
        .map((a) => (
          <li key="a.id">
            <p>{a.content}</p>
            has {a.votes}{" "}
            <button
              onClick={() =>
                store.dispatch(voteAnecdote(a.id))
              }
            >
              vote
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

const renderApp = () => {
  root.render(<App />);
};

renderApp();
store.subscribe(renderApp);
