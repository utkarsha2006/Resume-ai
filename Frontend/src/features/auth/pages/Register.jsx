import React from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"

const Register = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <main>
      <div className='form-container'>
        <h1>Register</h1>
        <form>
          <div className='input-group'>
              <label htmlFor='username'>Username</label>
              <input type='username' id='username' name='username' placeholder='Enter Username : '/>
          </div>
          <div className='input-group'>
              <label htmlFor='email'>Email</label>
              <input type='email' id='email' name='email' placeholder='Enter email address : '/>
          </div>
          <div className='input-group'>
              <label htmlFor='password'>Password</label>
              <input type='password' id='password' name='password' placeholder='Enter password: '></input>
          </div>

          <button className='button primary-button'>Submit</button>
        </form>

        <p>Already have an account? <Link to={"/Login"}>Login</Link></p>
      </div>
    </main>
  )
}

export default Register