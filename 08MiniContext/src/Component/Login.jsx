import React, { useContext, useState } from 'react';
import userContext from '../Context/UserContext';
import userContextProvider from '../Context/UserContextProvider';

function Login() {

  const [username, setUsername] = useState('')
  const [pass, setPass] = useState('')

  const {setUser} = useContext(userContext)

  const handleSubmit = (e) => {
   e.preventDefault()
   setUser({username, pass})
  }


  return ( 
    <div className='flex flex-col justify-center'>
      <h2 className='text-xl'>Login</h2>
      <input 
      type="text" 
      className='px-6 py-1 rounded-lg my-1 bg-white max-w-lg self-center'
      placeholder='username'
      onChange={(e) => setUsername(e.target.value)}
      />
      <input type="text" placeholder='password'
      className='px-6 py-1 my-1 bg-white rounded-lg max-w-lg self-center'
      onChange={(e) => setPass(e.target.value)} 
      />
      <button 
      onClick={handleSubmit}
      className='bg-blue-500 text-white my-1 px-3 py-1 outline-none self-center w-28 rounded-lg'
      >Submit</button>
    
    </div>
   );
}

export default Login;