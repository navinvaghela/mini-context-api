import React, { useState, useContext } from 'react'
import UserContext from '../context/userContext'

const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const { setUser } = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("username", username, password)
        setUser({ username, password})
    }

    return (
      <div>
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
              <input type='text' value={username} placeholder='username' onChange={(e) => setUsername(e.target.value)} />
              <input type='password' value={password} placeholder='password' onChange={(e) => setPassword(e.target.value)} />
              <button type='submit'>Submit</button>
          </form>
      </div>
    )
}

export default Login