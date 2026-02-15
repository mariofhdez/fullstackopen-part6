import { useSelector, useDispatch } from 'react-redux'
import { voteAnecdote } from './reducers/anecdoteReducer';
import AnecdoteForm from './components/AnecdoteForm';

const App = () => {
    const anecdotes = useSelector(state => state) 
    const dispatch = useDispatch()
  return (
    <>
      <h2>Anecdotes</h2>
      <AnecdoteForm />
      <ul>
        {anecdotes.sort((a, b) => {
          if (a.votes > b.votes) return -1
          if (a.votes < b.votes) return 1
          else return 0
        })
        .map((a) => (
          <li key={a.id}>
            <p>{a.content}</p>
            has {a.votes}{" "}
            <button
              onClick={() =>
                dispatch(voteAnecdote(a.id))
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

export default App