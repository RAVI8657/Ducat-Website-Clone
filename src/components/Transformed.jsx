import React from 'react'

function Transformed() {
  return (
    <>
      <div className='container-fluid my-5 text-center' style={{background: 'linear-gradient(135deg, #0b1c3e, #0d2456 50%, #0a1832)'}}>
        <div>
        <button className='bg-transparent text-white mt-4 fs-5'>Success Stories</button>
        <h1 className='fw-bold' style={{fontSize: '3rem', fontWeight: '900px', color: 'white'}}>Careers transformed every day</h1>
      </div>
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active m-auto" data-bs-interval="2000">
      <div className='row justify-content-center'>
         <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent">
                <img src="https://images.pexels.com/photos/5621968/pexels-photo-5621968.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent">
                <img src="https://images.pexels.com/photos/5621968/pexels-photo-5621968.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent">
                <img src="https://images.pexels.com/photos/36697287/pexels-photo-36697287.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
      </div>
    </div>
    <div className="carousel-item" data-bs-interval="4000">
       <div className='row justify-content-evenly'>
         <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent">
                <img src="https://images.pexels.com/photos/7988080/pexels-photo-7988080.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent" >
                <img src="https://images.pexels.com/photos/7988080/pexels-photo-7988080.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent">
                <img src="https://images.pexels.com/photos/5621968/pexels-photo-5621968.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
      </div>
    </div>
    <div className="carousel-item" data-bs-interval="2000">
       <div className='row justify-content-evenly'>
         <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent" >
                <img src="https://images.pexels.com/photos/7988080/pexels-photo-7988080.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent">
                <img src="https://images.pexels.com/photos/5621968/pexels-photo-5621968.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text  text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-12 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-4 bg-transparent" >
                <img src="https://images.pexels.com/photos/5621968/pexels-photo-5621968.jpeg" className="card-img-top" alt="..."/>
                <div className="card-body">
                <p className="card-text text-white">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                </div>
                </div>
            </div>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<div className='container d-flex flex-wrap justify-content-between'>
    <div>
       <h1 className='fw-bold mt-5' style={{fontSize: '4rem', fontWeight: '900px', color: 'white'}}>Get a Personalised
        <br/>
        Learning Roadmap</h1>
        <p className='text-white'>Let our AI guide you toward the best career path based on your background,
        goals <br/>and aspirations.   Get expert counselling and a custom roadmap to reach your dream job.</p>
    </div>
    <div className='bg-white rounded-4 mt-5 mb-5' style={{width: '500px', height: '550px'}}>
        <h1 style={{fontSize: '3rem', fontWeight: '700'}}>Enquire Now</h1>
        <p>Fill in your details and our team will reach out to you </p>
        <form>
        <div className="mb-3">
        <input type="text" class="form-control" id="exampleFormControlInput1" placeholder="Full Name" required/>
        </div>
        <div className="mb-3">
        <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" required/>
        </div>
        <div className="mb-3">
        <input type="tel" class="form-control" id="exampleFormControlInput1" placeholder="Phone number" required/>
        </div>
        <div className="mb-3">
        <select className="form-select" aria-label="Default select example" required>
        <option selected>Select a Course</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
        </select>
        </div>
        <div className="mb-3">
       <select className="form-select" aria-label="Default select example" required>
        <option selected>Select a Branch</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
        </select>
        </div>
        <div className="mb-3">
        <label for="exampleFormControlTextarea1" class="form-label">solve : 8 - 1 = ?</label>
       <input type="number" className="form-control" id="exampleFormControlInput1" placeholder="Enter Answer" required/>
        </div>
        <button type="submit" className="btn btn-primary custom-card shadow-sm mb-3">Submit</button>
    </form>
    </div>
</div>
</div>
    </>
  )
}

export default Transformed
