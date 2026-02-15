import ReactDOM from "react-dom/client";
import { createStore } from "redux";
import { Provider } from 'react-redux'

import anecdoteReducer, {   voteAnecdote } from "./reducers/anecdoteReducer";
import "./index.css";
import AnecdoteForm from "./components/AnecdoteForm";
import App from "./App";

const store = createStore(anecdoteReducer);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
