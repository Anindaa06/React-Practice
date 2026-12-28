import UserContextProvider from './Context/UserContextProvider'
import './App.css'
import Login from './Component/Login'
import Profile from './Component/Profile'


function App() {

  return (
    <UserContextProvider>
      <h1 className='text-xl mb-10'>Learning React redux toolkit and specifically User Context</h1>
      <Login />
      <Profile />

    </UserContextProvider>
  )
}

export default App
