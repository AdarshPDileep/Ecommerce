import React from 'react'

function Forgotpage() {
  return (
    <div>
      <div className="container-fluid login-first-container">
          <div className="login-box col-sm-12">
             <img className='login-box-logo' src='https://images.seeklogo.com/logo-png/61/2/glossier-icon-logo-png_seeklogo-618085.png'width="100px"></img>
            <h1 className='text-logo text-dark' >Glimpze</h1>
            <h1 className='login-text'>Login</h1>
                    <form className='form'>

                    <div className="mb-3">
                      <input type="email" className="form-control" id="email" placeholder="Password" required />
                    </div>
                    <div className="mb-3">
                      <input type="password" className="form-control" id="password" placeholder="Repeat password" required />
                    </div>
                    <div className="d-grid">
                      <button type="submit" className="login-button btn btn-dark">Login</button>
                      <p className='login-option mt-4'>Don't have an account?   <a className='signup-text' href='#'>Sign Up</a></p>
                    </div>
                  </form>
          </div>

        </div>
    </div>
  )
}

export default Forgotpage
