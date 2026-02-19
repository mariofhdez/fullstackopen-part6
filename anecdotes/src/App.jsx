import { useEffect } from 'react';
import { useDispatch } from 'react-redux'

import AnecdoteFilter from './components/AnecdoteFilter';
import AnecdoteForm from './components/AnecdoteForm';
import AnecdoteList from './components/AnecdoteList';
import Notification from './components/Notification';

import { setAnecdotes } from './reducers/anecdoteReducer';
import anecdoteService from './service/anecdotes';

const App = () => {
  const dispatch = useDispatch()
  
  useEffect(() => {
    anecdoteService.getAll().then(anecdotes => dispatch(setAnecdotes(anecdotes)))
  })

  return (
    <>
      <h2>Anecdotes</h2>
      <Notification />
      <AnecdoteFilter />  
      <AnecdoteList />
      <AnecdoteForm />
    </>
  );
};

export default App