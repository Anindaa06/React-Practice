import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  let counter = 15

  return (
    <>
      <h1>Learning Hooks</h1>
      <h2>Counter : {counter}</h2>

      <div className='contain'>
        <button>Add Button</button>
        
        <button>Decrease Button</button>
      </div>
      
    </>
  )
}

export default App
