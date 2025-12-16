import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import "../Login/Login.css"

function Login() {

  const navigate = useNavigate()

  const handleLogin = (e) => {
  e.preventDefault();
  const storedEmail = localStorage.getItem("Email");
  const storedPassword = localStorage.getItem("Password");

  if (document.getElementById("email").value === storedEmail && document.getElementById("password").value === storedPassword) {
    alert("Login successful!");
    localStorage.setItem("loginStatus",true)
    navigate("/homepage")
  } else {
    alert("Invalid datas");
  }
};




  return (
    <>
      <div className="container-fluid login-first-container">
          <div className="login-box col-sm-12">
             <img className='login-box-logo' src='https://images.seeklogo.com/logo-png/61/2/glossier-icon-logo-png_seeklogo-618085.png'width="100px"></img>
            <h1 className='text-logo text-dark' >Glimpze</h1>
            <h1 className='login-text'>Login</h1>
                    <form className='form' onSubmit={handleLogin}>

                    <div className="mb-3">
                      <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
                    </div>
                    <div className="mb-3">
                      <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
                    </div>
                    <div className="d-grid">
                      <button type="submit" className="login-button btn btn-dark">Login</button>
                      <p className='login-option mt-4'>Don't have an account?  <Link to= "/signin"> <a className='signup-text' href='#'>Sign Up</a></Link></p>
                    </div>
                  </form>
          </div>

        </div>
      
    </>
  )
}

export default Login
