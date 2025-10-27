
import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { login as loginService, register as registerService } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { login, user } = useAuth()

  const isRegister = location.pathname === '/register'

  // If already authenticated, redirect to home and prevent viewing login/register
  React.useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    try {
      let data
              if (isRegister) {
      const res = await registerService(name, email, password);
      if (res?.token && res?.user) {
        login(res.user, res.token, res.expiresAt);
        navigate('/');
      }
    }
 else {
        data = await loginService(email, password)
      }

      if (data?.token && data?.user) {
        login(data.user, data.token, Number(data.expiresAt))
        navigate('/')
      } else {
        setErrorMsg('Authentication failed: invalid server response')
      }
    } catch (err) {
      setErrorMsg(err?.response?.data?.error || err.message || 'Login/Register failed')
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl mb-4 text-blue-200">{isRegister ? 'Register' : 'Login'}</h2>
      {errorMsg && <div className="text-red-500 mb-2">{errorMsg}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        {isRegister && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">
          {isRegister ? 'Register' : 'Login'}
        </button>
      </form>

      <p className="mt-4 text-sm">
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button className="text-blue-500 underline" onClick={() => navigate(isRegister ? '/login' : '/register')}>
          {isRegister ? 'Login' : 'Register'}
        </button>
      </p>
    </div>
  )
}