import { createSlice } from '@reduxjs/toolkit'

const fitlerSlice = createSlice({
    name: 'filter',
    initialState: '',
    reducers: {
        filterChange(state, action) {
            return action.payload
        }
    }
})

export const { filterChange } = fitlerSlice.actions
export default fitlerSlice.reducer