import { useDispatch } from "react-redux"
import { appendAnecdote } from "../reducers/anecdoteReducer";
import { setNotification } from "../reducers/notificationReducer";

const AnecdoteForm = () => {
    const dispatch = useDispatch();

    const addAnecdote = async (e) => {
      e.preventDefault();
      const content = e.target.anecdote.value;
      e.target.anecdote.value = "";
      dispatch(appendAnecdote(content));
      dispatch(setNotification(`new anecdote '${content}'`,5000))
      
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