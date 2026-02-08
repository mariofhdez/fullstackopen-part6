import ReactDOM from 'react-dom/client'
import { createStore } from 'redux'
import counterReducer from './reducers/counterReducer'

const store = createStore(counterReducer)

const App = () => {
  return (
    <>
      <h1>give feedback</h1>
      <button onClick={() => store.dispatch({ type: "GOOD"})}>good</button>
      <button onClick={() => store.dispatch({ type: "OK"})}>ok</button>
      <button onClick={() => store.dispatch({ type: "BAD"})}>bad</button>
      <button onClick={() => store.dispatch({ type: "ZERO"})}>reset stats</button>

      <h2>Statistics</h2>
      <p>Good: {store.getState().good}</p>
      <p>Ok: {store.getState().ok}</p>
      <p>Bad: {store.getState().bad}</p>
    </>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))

const renderApp = () => {
  root.render(<App />)
}

renderApp()
store.subscribe(renderApp)