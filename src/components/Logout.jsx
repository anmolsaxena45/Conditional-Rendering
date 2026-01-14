import React from 'react'
import './Logout.css'

const Logout = ({setLogged}) => {
  return (
    <div>
      <h1>Congrat's! You are Logged in.</h1>
        <button id="logout" onClick={()=> {setLogged(1)}}>Logout</button>
    </div>
  )
}

export default Logout
