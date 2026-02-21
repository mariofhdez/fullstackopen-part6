import { useReducer, createContext } from "react";

const notificationReducer = (state, action) => {
    switch(action.type){
        case 'SET_MESSAGE':{
            console.log(action.payload);
            return action.payload}
        case 'REMOVE':
            return ''
        default:
            state
    }
}

// export const setNotification = (message, time)=> {
//     return async(notificationDispatch) => {
//         notificationDispatch({type: 'SET_MESSAGE', message})
//         setTimeout(() => { notificationDispatch({type: 'REMOVE'})}, time)
//     }
// }

const NotificationContext = createContext()

export const NotificationContextProvider = (props) => {
    const [notification, notificationDispatch] = useReducer(notificationReducer, '')

    return(
        <NotificationContext.Provider value={{notification, notificationDispatch}}>
            {props.children}
        </NotificationContext.Provider>
    )
}

export default NotificationContext