import { useQuery } from '@tanstack/react-query'

import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";

function App() {

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: async () => {
      const response = await fetch('http://localhost:3001/anecdotes')
      if (!response.ok){
        throw new Error('Failed to fetch anecdotes')
      }
      return await response.json()
    },
    refetchOnWindowFocus: false,
    retry: 1
  })

  const handleVote = (anecdote) => {
    console.log("vote");
  };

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
      <AnecdoteForm />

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
