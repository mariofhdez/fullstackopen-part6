import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";

function App() {
  const handleVote = (anecdote) => {
    console.log("vote");
  };

  const anecdotes = [
    {
      content: "the app state is in redux store",
      votes: 1,
      id: "1",
    },
    {
      content: "state changes are made with actions",
      votes: 0,
      id: "2",
    },
    {
      id: "c47c",
      content: "this is a new note with json db",
      votes: 0,
    },
    {
      id: "c73c",
      content: "Let's see if it works",
      votes: 0,
    },
  ];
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
