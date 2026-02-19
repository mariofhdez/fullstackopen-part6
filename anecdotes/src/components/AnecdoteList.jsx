import { useDispatch, useSelector } from "react-redux";
import { votingAnecdote } from "../reducers/anecdoteReducer";
import { removeNotification, setMessage } from "../reducers/notificationReducer";

const Anecdote = ({ anecdote, handleVote }) => {
  return (
    <li>
      <p>{anecdote.content}</p>
      has {anecdote.votes} <button onClick={handleVote}>vote</button>
    </li>
  );
};

const AnecdoteList = () => {
  const dispatch = useDispatch();
  const anecdotes = useSelector((state) => {
    if( state.filter === '' || state.filter === undefined) return state.anecdotes
    else return state.anecdotes.filter(a => a.content.toLowerCase().includes(state.filter.toLowerCase()))
  });
  return (
    <ul>
      {[...anecdotes]
        .sort((a, b) => {
          if (a.votes > b.votes) return -1;
          if (a.votes < b.votes) return 1;
          else return 0;
        })
        .map((a) => (
          <Anecdote
            key={a.id}
            anecdote={a}
            handleVote={() => {
              dispatch(votingAnecdote(a))
              dispatch(setMessage(`you voted '${a.content}'`))
                    setTimeout(() => {dispatch(removeNotification())}, 5000)
            }}
          />
        ))}
    </ul>
  );
};

export default AnecdoteList