const anecdoteReducer = (state = [], action) => {
  switch (action.type) {
    case "NEW_ANECDOTE":{
      console.log(action.payload);
      return [...state, (action.payload)];
    }
    case "VOTE": {
      const id = action.payload.id;
      const anecdoteToChange = state.find((a) => a.id === id);
      const changedAnecdote = {
        ...anecdoteToChange,
        votes: anecdoteToChange.votes + 1,
      };
      return state.map((a) => (a.id !== id ? a : changedAnecdote));
    }
    default:
      return state;
  }
};

export const createAnecdote = (content) => {
  return {
    type: "NEW_ANECDOTE",
    payload: {
      content,
      votes: 0,
      id: generateId()
    }
  }
}

export const voteAnecdote = (id) => {
    return {
        type: "VOTE",
        payload: { id }
    }
}

const generateId = () => Number((Math.random() * 1000000).toFixed(0));

export default anecdoteReducer