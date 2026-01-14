import { useState } from 'react'
import './App.css'
import Login from './components/Login.jsx'
import Logout from './components/Logout.jsx'

function App() {
const [isLogged, setLogged] = useState(1);
  return (
    <>
    {isLogged? <Login setLogged={setLogged}/> : <Logout  setLogged={setLogged}/>}
    </>
  )
}

export default App
