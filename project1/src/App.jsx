import { useState } from 'react'
import './App.css'

function App() {
  const [colour, setColour] = useState("black")

  return (
    <div className="w-full h-screen duration-200" style={{backgroundColor: colour}}>
      <div className='fixed left-6 inset-y-0 flex flex-col justify-center '>
        <div className='flex flex-col justify-center bg-amber-50 rounded-full px-2 py-1 gap-2 shadow-2xl h-full'>
          
          <button className='outline-none px-2 py-1 rounded-full text-white' style={{backgroundColor: 'red'}} onClick={() => setColour("red")}>Red</button>

          <button className='outline-none px-2 py-1 rounded-full text-black' style={{backgroundColor: 'yellow'}} onClick={() => setColour("yellow")}>Yellow</button>

          <button className='outline-none px-2 py-1 rounded-full text-white' style={{backgroundColor: 'green'}} onClick={() => setColour("green")}>Green</button>
        </div>
      </div>
    </div>
  )
}

export default App
