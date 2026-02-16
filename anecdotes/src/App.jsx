import AnecdoteFilter from './components/AnecdoteFilter';
import AnecdoteForm from './components/AnecdoteForm';
import AnecdoteList from './components/AnecdoteList';

const App = () => {

  return (
    <>
      <h2>Anecdotes</h2>
      <AnecdoteFilter />  
      <AnecdoteList />
      <AnecdoteForm />
    </>
  );
};

export default App