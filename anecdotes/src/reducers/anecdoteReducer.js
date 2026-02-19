import { createSlice } from "@reduxjs/toolkit";
import anecdoteService from '../service/anecdotes'

// const generateId = () => Number((Math.random() * 1000000).toFixed(0));

const anecdoteSlice = createSlice({
  name: "anecdotes",
  initialState: [],
  reducers: {
    createAnecdote(state, action) {
      state.push(action.payload);
    },
    voteAnecdote(state, action){
      const changedAnecdote = action.payload;
      return state.map((a) => (a.id !== changedAnecdote.id ? a : changedAnecdote));
    },
    setAnecdotes(state, action){
      return action.payload
    }
  },
});

export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

export const appendAnecdote = (content) => {
  return async (dispatch) => {
    const newAnecdote = await anecdoteService.createNew(content)
    dispatch(createAnecdote(newAnecdote))
  }
}

export const votingAnecdote = (anecdote) => {
  return async (dispatch) => {
    const anecdoteToChange = await anecdoteService.updateVote(anecdote)
    dispatch(voteAnecdote(anecdoteToChange))
  }
}

export const { createAnecdote, voteAnecdote, setAnecdotes } = anecdoteSlice.actions
export default anecdoteSlice.reducer