import { useDispatch } from "react-redux"
import { createAnecdote } from "../reducers/anecdoteReducer";
import { removeNotification, setMessage } from "../reducers/notificationReducer";

const AnecdoteForm = () => {
    const dispatch = useDispatch();
    const addAnecdote = (e) => {
      e.preventDefault();
      const content = e.target.anecdote.value;
      e.target.anecdote.value = "";
      dispatch(createAnecdote(content));
      dispatch(setMessage('a new note was created'))
      setTimeout(() => {dispatch(removeNotification())}, 5000)
    };

    return(
      <>
      <h2>Create new</h2>
        <form onSubmit={addAnecdote}>
        <input type="text" name="anecdote" />
        <button type="submit">add</button>
      </form>
      </>
    )
}

export default AnecdoteForm