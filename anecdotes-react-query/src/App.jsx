import { useQuery } from '@tanstack/react-query'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createAnecdote, updateAnecdote } from './requests';

import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";
import NotificationContext from './NotificationContext';
import { useContext } from 'react';
import { getAll } from './requests';

function App() {
    const queryClient = useQueryClient()
    const { notificationDispatch } = useContext(NotificationContext)

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
      notificationDispatch({type: 'SET_MESSAGE', payload: `new anecdote '${newAnecdote.contentcl}' was created` })
      setTimeout(() => { notificationDispatch({type: 'REMOVE'})}, 5000)
    },
    onError: (error) => {
      notificationDispatch({type: 'SET_MESSAGE', payload: `${error}` })
      setTimeout(() => { notificationDispatch({type: 'REMOVE'})}, 5000)
    }
  })

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updatedAnecdote)=>{
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.map(a => a.id !== updatedAnecdote.id ? a : updatedAnecdote))
      notificationDispatch({type: 'SET_MESSAGE', payload: `your vote is '${updatedAnecdote.content}'` })
      setTimeout(() => { notificationDispatch({type: 'REMOVE'})}, 5000)
    }
  })

  const handleVote = (anecdote) => {
    updateAnecdoteMutation.mutate({...anecdote, votes: anecdote.votes + 1})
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
      <Notification />
      <AnecdoteForm mutation={newAnecdoteMutation} />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <p>{anecdote.content}</p>
          <p>
            votes: {anecdote.votes}{' '}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
