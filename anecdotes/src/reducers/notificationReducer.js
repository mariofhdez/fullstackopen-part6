import { createSlice } from '@reduxjs/toolkit'

const initialState = 'render here notification...'

const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        setMessage(state, action){
            state.notification = action.payload;
            setTimeout(() => state.notification = null, 5000)
        }
    }
})

export const { setMessage } = notificationSlice.actions
export default notificationSlice.reducer