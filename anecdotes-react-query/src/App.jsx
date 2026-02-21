import { useQuery } from '@tanstack/react-query'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createAnecdote } from './requests';

import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";
import { getAll } from './requests';

function App() {
    const queryClient = useQueryClient()

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
    }
  })

  const handleVote = (anecdote) => {
    console.log("vote", anecdote.id);
  };

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: async () => getAll(),
    refetchOnWindowFocus: false,
    retry: 1
  })

  console.log(JSON.parse(JSON.stringify(result)));

  if(result.isLoading){
    return <div>Loading data...</div>
  }

  if(result.isError){
    return <p>anecdote service not available due to problems</p>
  }

  const anecdotes =  result.data

  return (
    <div>
      <h2>Anecdote app</h2>
      <Notification message={null} />
      <AnecdoteForm mutation={newAnecdoteMutation} />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <p>{anecdote.content}</p>
          <p>
            votes: {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
