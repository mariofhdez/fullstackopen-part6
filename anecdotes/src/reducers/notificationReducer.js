import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
    name: "notification",
    initialState: null,
    reducers: {
        setMessage(state, action){
            return action.payload;
        },
        removeNotification(state, action){
            return null
        }
        
    }
})

export const setNotification = (message, time) => {
    return async(dispatch) => {
        dispatch(setMessage(message))
        setTimeout(() => {dispatch(removeNotification())}, time)
    }
}

export const { setMessage, removeNotification } = notificationSlice.actions
export default notificationSlice.reducer