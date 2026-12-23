import { useState, useCallback, useEffect, useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numall, setNumall] = useState(false)
  const [charall, setCharall] = useState(false)
  const [pass, setPass] = useState("")

  const passref = useRef(null)

  const passgen = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numall) str += "0123456789"
    if (charall) str += "!@#$%^&*()-_=+[]{}|;:,.<>?"
    for (let i = 0; i <= length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPass(pass)
  }, [length, numall, charall, setPass])

  const copypass = useCallback(() => {
    passref.current?.select()
    window.navigator.clipboard.writeText(pass)
  }, [pass])

  useEffect(() => {
    passgen()
  }, [length, charall, numall, setPass])

  return (
    <>
      <div className='w-full max-w-md bg-gray-700 my-8 px-5 mx-auto py-4 rounded-lg text-yellow-500'>
        <div className='flex rounded-2xl mb-4'>
          <input 
          type="text"
          value = {pass}
          className='outline-none w-full py-1 px-2 bg-white text-black'
          placeholder='Password'
          readOnly
          ref={passref}
          />
          <button className='bg-blue-500 text-white px-3 py-0.5'
          onClick={copypass}>
            copy
          </button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => {setLength(e.target.value)}} />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            defaultChecked={numall}
            id='numinput'
            onChange={() => {
              setNumall((prev) => !prev);
            }}  />
            <label htmlFor="charall">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input 
            type="checkbox" 
            defaultChecked={charall}
            id='charinput'
            onChange={() => {
              setCharall((prev) => !prev);
            }}  />
            <label htmlFor="charall">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
