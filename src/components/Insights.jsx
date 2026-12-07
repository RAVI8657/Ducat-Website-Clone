import React from 'react'
import { BsAndroid2 } from "react-icons/bs";
import { BsBullseye } from "react-icons/bs";
import { GiStarFormation } from "react-icons/gi";
import { FaBriefcase } from "react-icons/fa6";
import { FaVideo } from "react-icons/fa";
import { PiMedalFill } from "react-icons/pi";

function Insights() {
  return (
    <div className='container d-flex flex-column flex-wrap my-5 align-content-center'>
      <div className='container-inner text-center '>
        <h1 style={{fontSize: '3rem', fontWeight: 800}}>More than a course.
            <br/><span style={{color: 'skyblue'}}> A career engine.</span></h1>
        <p>Everything you need to go from learner to professional — in one structured program.</p>
      </div>
      <div className='row'>
         <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12'>
                <div className="card custom-card shadow-sm bg-light-subtle" style={{width: '100%'}}>
                    <div>
                        <h1>&nbsp;&nbsp;&nbsp;<BsAndroid2 /></h1>
                    </div>
                <div className="card-body">
                <h5 className="card-title">AI Mentor 24×7</h5>
                <p className="card-text">Get instant answers, personalised feedback and study plans powered by AI — anytime you need it.</p>
              </div>
            </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12'>
                <div className="card custom-card shadow-sm bg-light-subtle" style={{width: '100%'}}>
                    <div>
                        <h1>&nbsp;&nbsp;&nbsp;<BsBullseye /></h1>
                    </div>
                <div className="card-body">
                <h5 className="card-title">Adaptive Learning Paths</h5>
                <p className="card-text">Your roadmap adapts to your pace, skill level and career goals for maximum efficiency.</p>
              </div>
            </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12'>
                <div className="card custom-card shadow-sm bg-info-subtle text-info-emphasis" style={{width: '100%'}}>
                    <div>
                        <h1>&nbsp;&nbsp;&nbsp;<GiStarFormation /></h1>
                    </div>
                <div className="card-body">
                <h5 className="card-title">Live Projects</h5>
                <p className="card-text">Work on real industry projects that you can showcase to employers and add to your portfolio.</p>
              </div>
            </div>
            </div>
      </div>
       <div className='row'>
         <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12'>
                <div className="card custom-card shadow-sm bg-light-subtle" style={{width: '100%'}}>
                    <div>
                        <h1>&nbsp;&nbsp;&nbsp;<FaBriefcase /></h1>
                    </div>
                <div className="card-body">
                <h5 className="card-title">100% Placement Support</h5>
                <p className="card-text">Dedicated placement team, mock interviews, resume reviews, and direct referrals to 800+ companies.</p>
              </div>
            </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12'>
                <div className="card custom-card shadow-sm bg-light-subtle" style={{width: '100%'}}>
                    <div>
                        <h1>&nbsp;&nbsp;&nbsp;<FaVideo /></h1>
                    </div>
                <div className="card-body">
                <h5 className="card-title">Live + Recorded Classes</h5>
                <p className="card-text">Attend live sessions with experts and rewatch recordings whenever you want, forever.</p>
              </div>
            </div>
            </div>
            <div className='col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-12'>
                <div className="card custom-card shadow-sm bg-info-subtle text-info-emphasis" style={{width: '100%'}}>
                    <div>
                        <h1>&nbsp;&nbsp;&nbsp;<PiMedalFill /></h1>
                    </div>
                <div className="card-body">
                <h5 className="card-title">Industry-recognized Certificate</h5>
                <p className="card-text">Earn a certificate recognised by leading tech companies that validates your skills.</p>
              </div>
            </div>
            </div>
      </div>
    </div>
  )
}

export default Insights
