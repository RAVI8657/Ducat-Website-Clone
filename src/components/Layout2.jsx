import React from 'react'

function Layout2() {
  return (
    <div className='container w-75 rounded-5 my-5 d-flex flex-column flex-wrap justify-content-center' style={{background: 'linear-gradient(135deg, #081c45, #123d93)'}}>
         <div className='row align-items-center justify-content-between g-4'>
        <div>
        <h1 style={{marginTop: '5%', fontSize: '3rem', fontWeight:'900', color:'white', textAlign: 'center'}}>Numbers that speak for themselves.</h1>
        <p style={{color : "white",textAlign: 'center'}}>India's leading AI, Data Science & Software Training Institute with thousands of successful placements.</p>
        </div>
        <div className='container mb-3'>
             <div className='row g-4'>
            <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-5">
                <div className='icon-body bg-primary m-auto'>
                <h1 style={{textAlign: 'center'}}>🎓</h1>
                </div>
                <div className="card-body">
                <h1 className="card-text"><span style={{color: 'skyblue', fontSize: '3rem', fontWeight: '700'}}>400,000+</span></h1>
                                <p>Learners - all details will be shared soon</p>
                </div>
                </div>
            </div>
             <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-5">
                <div  className='icon-body bg-primary m-auto'>
                <h1 style={{textAlign: 'center'}}>🏢</h1>
                </div>
                <div className="card-body">
                <h1 className="card-text"><span style={{color: 'chartreuse', fontSize: '3rem', fontWeight: '700'}}>500+</span></h1>
                        <p>Hiring Partners - all details will be shared soon</p>
                </div>
                </div>
            </div>
             <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-5">
                <div  className='icon-body bg-primary m-auto'>
                <h1 style={{textAlign: 'center'}}>📈</h1>
                </div>
                <div className="card-body">
                <h1 className="card-text"><span style={{color: 'skyblue', fontSize: '3rem', fontWeight: '700'}}>94%</span></h1>
                        <p>Success Rate - all details will be shared soon </p>
                </div>
                </div>
            </div>
             <div className='col-xxl-3 col-xl-3 col-lg-3 col-md-6 col-sm-12 '>
                <div className="card custom-card shadow-sm rounded-5">
               <div  className='icon-body bg-primary m-auto'>
                <h1 style={{textAlign: 'center'}}>📚</h1>
                </div>
                <div className="card-body">
                <h1 className="card-text"><span style={{color: 'chartreuse', fontSize: '3rem', fontWeight: '700'}}>180+</span></h1>
                                <p>Courses - all details will be shared soon  </p>
                </div>
                </div>
            </div>
        </div>
        </div>
        </div>
    </div>
  )
}

export default Layout2
