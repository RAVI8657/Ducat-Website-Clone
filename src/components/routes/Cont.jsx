import React from 'react';
import Footer from '../Footer';

function Cont () {
  return (
    <div>
    <section className="contact-hero-banner position-relative d-flex align-items-center justify-content-center text-center text-white">
      {/* Dark/Blue Overlay */}
      <div className="banner-overlay position-absolute top-0 start-0 w-100 h-100"></div>

      {/* Content */}
      <div className="container position-relative py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <h1 className="display-4 fw-bold mb-3 tracking-wide">
              Contact Us
            </h1>
            <p className="lead fs-5 mb-0 fw-normal">
              Talk to our team about courses, centres, admissions, and partnerships.
            </p>
          </div>
        </div>
      </div>
    </section>
    <div className='container w-75 d-flex flex-column my-5 bg-body-secondary rounded-4 shadow-sm p-5'>
      <div>
      <h2 className='fw-bold text-center mt-2' style={{fontSize: '2.5rem', fontWeight: '900px'}}>Send Us a Message</h2>
      <p className='text-center'>For further details, including questions and partnership opportunities, please email <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>to: info@ducatindia.com</span> or use our contact form.</p>
      </div>
        <form className="row g-3 needs-validation" novalidate>
  <div className="col-md-6">
    <label for="validationCustom01" className="form-label">Name</label>
    <input type="text" className="form-control" id="validationCustom01" placeholder='Name' required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-6">
    <label for="validationCustom02" className="form-label">Email</label>
    <input type="Email" className="form-control" id="validationCustom02" placeholder='Email Address' required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-4">
    <label for="validationCustom03" className="form-label">Phone</label>
    <input type="text" className="form-control" id="validationCustom03" placeholder='Phone Number' required/>
    <div className="invalid-feedback">
      Please provide a valid city.
    </div>
  </div>
  <div className="col-md-3">
    <label for="validationCustom04" className="form-label">Center</label>
    <select className="form-select" id="validationCustom04" required>
      <option selected disabled value="">Select Branch</option>
      <option>Noida Sector 16</option>
      <option>Noida Extension</option>
      <option>Sector-63,Noida</option>
      <option>South Ex.</option>
      <option>Gurugram</option>
      <option>Pitampura</option>
    </select>
    <div className="invalid-feedback">
      Please select a valid state.
    </div>
  </div>
  <div className="col-md-3">
     <label for="validationCustom04" className="form-label">Course</label>
    <select className="form-select" id="validationCustom04" required>
      <option selected disabled value="">Select Course</option>
      <option>Noida Sector 16</option>
      <option>Noida Extension</option>
      <option>Sector-63,Noida</option>
      <option>South Ex.</option>
      <option>Gurugram</option>
      <option>Pitampura</option>
    </select>
    <div className="invalid-feedback">
      Please select a valid state.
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
  <div class="mb-3 w-75">
  <label for="exampleFormControlTextarea1" class="form-label">How can we help you?*</label>
  <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
</div>
  <div className="col-12 text-center">
    <button className="btn custom-card shadow-sm w-75" style={{background: 'linear-gradient(135deg, #081c45, #123d93)', color: 'white'}} type="submit">Submit form</button>
  </div>
</form>
      </div>
      <Footer/>
    </div>
  );
};

export default Cont;