import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <Card name="Monkey 2" price={10}/>
    <Card name="Monkey 1" price={20}/>
   </>
  )
}

export default App
