const AnecdoteForm = () => {
  const addAnecdote = (e) => {
    e.preventDefault();
    const content = e.target.anecdote.value;
    e.target.anecdote.value = "";
    console.log(`new anecdote ${content}`);
  };
  return (
    <div>
        <h3>Create new</h3>
        <form onSubmit={addAnecdote}>
            <input type="text" name="anecdote" />
            <button type="submit">add</button>
        </form>
    </div>
  );
};

export default AnecdoteForm;
