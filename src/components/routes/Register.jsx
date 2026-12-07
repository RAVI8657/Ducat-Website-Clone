import React from 'react'
import Footer from '../Footer'

function Register() {
  return (
    <div>
    <div className='container d-flex align-items-center justify-content-center py-5 w-75 bg-info-subtle my-3'>
      <div className='row align-items-center justify-content-between g-4'>
      <div className='col-xxl-6 col-xl-6 col-md-6 col-sm-12 text-center'>
        <img className='img-fluid custom-card shadow-sm rounded-4' src='images (3).jpg' alt='404 not found'></img>
      </div>
      <div className='col-xxl-6 col-xl-6 col-md-6 col-sm-12'>
     <form className="row needs-validation" style={{maxWidth : '500px' , align : ''}} novalidate>
      <h4 style={{color: 'darkblue'}}>Online Registration Form</h4>
      <p>Register online today and take the first step towards success!</p>
  <div className="col-md-12">
    <label for="validationCustom01" className="form-label">First name</label>
    <input type="text" className="form-control" id="validationCustom01" required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-12">
    <label for="validationCustom02" className="form-label">Last name</label>
    <input type="text" className="form-control" id="validationCustom02" required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-12">
    <label for="validationCustom02" className="form-label">Email</label>
    <input type="email" className="form-control" id="validationCustom02" required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-12">
    <label for="validationCustom02" className="form-label">password</label>
    <input type="password" className="form-control" id="validationCustom02" required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-12">
    <label for="validationCustomUsername" className="form-label">Username</label>
    <div className="input-group has-validation">
      <span className="input-group-text" id="inputGroupPrepend">@</span>
      <input type="text" className="form-control" id="validationCustomUsername" aria-describedby="inputGroupPrepend" required/>
      <div className="invalid-feedback">
        Please choose a username.
      </div>
    </div>
  </div>
  <div className="col-md-12">
    <label for="validationCustom03" className="form-label">City</label>
    <input type="text" className="form-control" id="validationCustom03" required/>
    <div className="invalid-feedback">
      Please provide a valid city.
    </div>
  </div>
  <div className="col-md-7">
    <label for="validationCustom04" className="form-label">State</label>
    <select className="form-select" id="validationCustom04" required>
      <option selected disabled value="">Choose...</option>
      <option>Bihar</option>
      <option>Lucknow</option>
      <option>Uttar-Pradesh</option>
      <option>Andhra Pradesh</option>
      <option>Jammu & kashmir</option>
      <option>Sikkim</option>
    </select>
    <div className="invalid-feedback">
      Please select a valid state.
    </div>
  </div>
  <div className="col-md-8">
    <label for="validationCustom05" className="form-label">Zip</label>
    <input type="text" className="form-control" id="validationCustom05" required/>
    <div className="invalid-feedback">
      Please provide a valid zip.
    </div>
  </div>
  <div className="col-12">
    <div className="form-check">
      <input className="form-check-input" type="checkbox" value="" id="invalidCheck" required/>
      <label className="form-check-label" for="invalidCheck">
        Agree to terms and conditions
      </label>
      <div className="invalid-feedback">
        You must agree before submitting.
      </div>
    </div>
  </div>
  <br/>
  <div className="col-6 mt-5">
    <button className="btn custom-card shadow-sm" style={{background: 'linear-gradient(135deg, #081c45, #123d93)', color: 'white'}} type="submit">Submit form</button>
  </div>
</form>
</div>
    </div>
    </div>
    <Footer/>
    </div>
  )
}

export default Register
