import { useContext } from "react"
import NotificationContext from "../NotificationContext"

const Notification = () => {
    const message = useContext(NotificationContext)
    if(!message.notification || message.notification === null || message.notification.isEmpty){
        return null
    }
    const style = {
        border: 'solid',
        padding: 10,
        borderWidth: 1,
        marginBottom: 10
    }
    return (
        <div style={style}>
            {message.notification}
        </div>
    )
}

export default Notification