import React from 'react'
import { Link } from 'react-router-dom'

function Layout() {
  return (
    <>
    <div className='container-fluid rounded-5'>
      <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2" aria-label="Slide 3"></button>
    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="3" aria-label="Slide 4"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active" data-bs-interval="2000">
      <div className='banner'>
        <div className='content'>
          <h1  style={{color: 'white'}}><span style={{fontSize: '3rem'}}>Become an Expert in</span>
            <br/>
                <span style={{fontSize: "4rem", color : 'orange'}}>DATA ANALYST + GEN AI</span></h1>
                <p style={{color : 'white'}}>Join our Data Analytics Program and learn industry-ready analytics skills under expert guidance. Master data visualization, reporting, dashboards, and business insights through practical training.
                  Become a skilled data analyst with real-world project experience and modern analytics tools.</p>
        </div>
      <div>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTctYTLX-4gDNnYSebSsX7UV1mQdYa6BT49guiAsDPTbZUPpG-nPEHAc4U&s=10" className="d-block" style={{borderRadius: "50px", marginLeft: '5%', border: '2px solid black', boxShadow: '15px 15px 15px #454313d5'}} width="90%" height="90%" alt="..."/>
      </div>
      </div>
      <button style={{marginLeft: '8%' }} type="button" className="btn btn-info btn-lg custom-card shadow-sm"><Link style={{color: 'black', textDecoration: 'none'}} to='/register'>Enroll Now➡️</Link></button>&nbsp;&nbsp;&nbsp;
      <button  type="button" className="btn btn-transparent btn-lg text-light custom-card shadow-sm"><Link style={{color: 'white', textDecoration: 'none'}} to="/cour">Explore Courses▶️</Link></button>
    </div>
    <div className="carousel-item" data-bs-interval="5000">
      <div className='banner'>
        <div className='content'>
          <h1 className='layout-text'><span style={{fontSize: '3rem'}}>Launch Your Career In</span>
            <br/>
                <span style={{color: 'orangered', fontSize: '4rem'}}>PYTHON FULL STACK WITH AI</span></h1>
                <p className='layout-text'>Join our AI Using Python Program and learn to build smart AI applications under the guidance of industry experts.
                  Master real-world AI concepts, work on practical projects, and become a skilled industry-ready AI professional.</p>
        </div>
      <div>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH-xOhvT0cC--AmwnVQ7hX0nDkTOYKoZNPVLHA23FuvbZh-2EmwLgX4_BB&s=10" className="d-block" style={{borderRadius: '50px', marginLeft: '5%', border: '2px solid black',boxShadow: '15px 15px 15px #454313d5'}} width="90%" height="380px" alt="..."/>
      </div>
      </div>
      <button style={{marginLeft: '8%' }} type="button" className="btn btn-info btn-lg custom-card shadow-sm"><Link style={{color: 'black', textDecoration: 'none'}} to='/register'>Enroll Now➡️</Link></button>&nbsp;&nbsp;&nbsp;
      <button  type="button" className="btn btn-transparent btn-lg text-light custom-card shadow-sm"><Link style={{color: 'white', textDecoration: 'none'}} to="/cour">Explore Courses▶️</Link></button>
    </div>
    <div className="carousel-item" data-bs-interval="7000">
      <div className='banner'>
        <div className='content'>
          <h1 className='layout-text'><span style={{fontSize: '3rem'}}>Grow with</span>
            <br/>
                    <span style={{color: 'orange', fontSize: '4rem'}}>MERN STACK + GEN AI</span></h1>
                    <p className='layout-text'>Join our MERN Stack Development Program and learn modern web development under expert guidance. Master frontend, backend, APIs, databases, and Gen-AI tools with practical training.
                      Become a skilled industry-ready full-stack developer with real-world project experience.</p>
        </div>
      <div>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJnIwT6EZnD1wlsRmVzPzUPirLc3dTlJmHEzjBBXYKuQ&s=10" className="d-block" style={{borderRadius: "50px" , border: '2px solid black',boxShadow: '15px 15px 15px #454313d5'}} width="90%" alt="..."/>
      </div>
      </div>
      <button style={{marginLeft: '8%' }} type="button" className="btn btn-info btn-lg custom-card shadow-sm"><Link style={{color: 'black', textDecoration: 'none'}} to='/register'>Enroll Now➡️</Link></button>&nbsp;&nbsp;&nbsp;
      <button  type="button" className="btn btn-transparent btn-lg text-light custom-card shadow-sm"><Link style={{color: 'white', textDecoration: 'none'}} to="/cour">Explore Courses▶️</Link></button>
    </div>
    <div className="carousel-item" data-bs-interval="2000">
      <div className='banner'>
        <div className='content'>
          <h1 className='layout-text'><span style={{fontSize:'3rem'}}>Become an Expert in</span>
            <br/>
                  <span style={{color: 'orange', fontSize: '3rem', fontWeight: '700'}}>DIGITAL MARKETING + GEN AI</span></h1>
                  <p className='layout-text'>Join our Digital Marketing + Gen AI Program and learn modern marketing skills under expert guidance. Master SEO, social media, ads, content creation, and AI-powered marketing tools through practical training.
                    Become a skilled industry-ready digital marketing professional with real-world project experience.</p>
        </div>
        <div>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYfnjYhU7Mzi_eLJaQXzBGQWO0zSsHKcUY-m7atPfD5w&s=10" className="d-block" style={{borderRadius: '50px', marginLeft: '6%', border: '2px solid black', boxShadow: '15px 15px 15px #454313d5'}} width="80%" alt="..."/>
      </div>
      </div>
       <button style={{marginLeft: '8%' }} type="button" className="btn btn-info btn-lg custom-card shadow-sm"><Link style={{color: 'black', textDecoration: 'none'}} to='/register'>Enroll Now➡️</Link></button>&nbsp;&nbsp;&nbsp;
      <button  type="button" className="btn btn-transparent btn-lg text-light custom-card shadow-sm"><Link style={{color: 'white', textDecoration: 'none'}} to="/cour">Explore Courses▶️</Link></button>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
    </>
  )
}

export default Layout
