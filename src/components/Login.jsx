import React, { useState } from 'react'
import "./Login.css";


const Login = ({setLogged}) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');

    const handleLogin = () => {
        if(username.trim() === ""|| email.trim() === ""){
            alert("Username or Email cannot be empty");
            return;
        }
        setLogged(0);

    }
  return (
    <div className="Login-Form">
        <label htmlFor="username">Username</label>
        <input type="text" id="username" value={username} onChange={(e)=> {setUsername(e.target.value)}} /> <br />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" value={email} onChange={(e)=> {setEmail(e.target.value)}}/> <br />

        <button id="login" onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login
