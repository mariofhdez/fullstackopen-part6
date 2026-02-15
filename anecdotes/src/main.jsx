import ReactDOM from "react-dom/client";
import { createStore } from "redux";
import "./index.css";

const initialState = [
  { content: "If it hurts, do it more often.", votes: 0 },
  {
    content: "Adding manpower to a late software project makes it later!",
    votes: 0,
  },
  {
    content:
      "The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
    votes: 0,
  },
  {
    content:
      "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    votes: 0,
  },
  { content: "Premature optimization is the root of all evil.", votes: 0 },
  {
    content:
      "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
    votes: 0,
  },
  {
    content:
      "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
    votes: 0,
  },
  { content: "The only way to go fast, is to go well.", votes: 0 },
];

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case "NEW_ANECDOTE":{
      console.log(action.payload);
      return [...state, (action.payload)];
    }
    case "VOTE": {
      const content = action.payload.content;
      const anecdoteToChange = state.find((a) => a.content === content);
      const changedAnecdote = {
        ...anecdoteToChange,
        votes: anecdoteToChange.votes + 1,
      };
      return state.map((a) => (a.content !== content ? a : changedAnecdote));
    }
    default:
      return state;
  }
};

const store = createStore(counterReducer);

const createAnecdote = (content) => {
  return {
    type: "NEW_ANECDOTE",
    payload: {
      content,
      votes: 0,
    }
  }
}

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
          <li>
            <p>{a.content}</p>
            has {a.votes}{" "}
            <button
              onClick={() =>
                store.dispatch({
                  type: "VOTE",
                  payload: { content: a.content },
                })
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
