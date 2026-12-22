import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  let [counter, setCounter] = useState(0)

  // let counter = 15
  const addValue = () => {
    console.log("Clicked", counter)
    counter += 1
    setCounter(counter)
  }

  const delValue = () => {
    console.log("Clicked", counter)
    counter -= 1
    setCounter(counter)
  }

  return (
    <>
      <h1>Learning Hooks</h1>
      <h2>Counter : {counter}</h2>

      <div className='contain'>
        <button onClick={addValue}>Add Button</button>
        
        <button onClick={delValue}>Decrease Button</button>
      </div>
      
    </>
  )
}

export default App
