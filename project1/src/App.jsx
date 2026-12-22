import { useState } from 'react'
import './App.css'

function App() {
  const [colour, setColour] = useState("black")

  return (
    <div className="w-full h-screen duration-200" style={{backgroundColor: colour}}>
      <div className='fixed bottom-6 flex flex-wrap justify-center inset-x-0 px-2 '>
        <div className='flex flex-wrap justify-center bg-amber-50 rounded-full px-2 py-3 gap-2 shadow-2xl'>
          
          <button className='outline-none px-2 py-1 rounded-full text-white' style={{backgroundColor: 'red'}} onClick={() => setColour("red")}>Red</button>

          <button className='outline-none px-2 py-1 rounded-full text-black' style={{backgroundColor: 'yellow'}} onClick={() => setColour("yellow")}>Yellow</button>

          <button className='outline-none px-2 py-1 rounded-full text-white' style={{backgroundColor: 'green'}} onClick={() => setColour("green")}>Green</button>
        </div>
      </div>
    </div>
  )
}

export default App
