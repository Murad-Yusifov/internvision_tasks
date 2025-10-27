import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import { login as loginService, register as registerService } from '../../services/authService'

const Login = () => {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      let res
      if (isRegister) {
        res = await registerService(name, email, password)
      } else {
        res = await loginService(email, password)
      }
      // res should contain { token, user, expiresAt }
      if (res?.token && res?.user) {
        login(res.user, res.token, res.expiresAt)
        navigate('/')
      } else {
        setError('Invalid response from server')
      }
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Auth failed')
    }
  }

  return (
    <div style={{maxWidth: 360, margin: '2rem auto'}}>
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      {error && <div style={{color: 'red'}}>{error}</div>}
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
        {isRegister && (
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
        )}
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <p style={{marginTop: '1rem'}}>
        <button onClick={() => setIsRegister(!isRegister)}>{isRegister ? 'Switch to Login' : 'Switch to Register'}</button>
      </p>
    </div>
  )
}

export default Login
