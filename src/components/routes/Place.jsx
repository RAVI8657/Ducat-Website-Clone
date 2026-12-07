
import React from "react";
import Footer from '../Footer'
const Place = () => {

  const services = [
    {
      icon: "📄",
      title: "Resume Building",
      desc: "Get professional guidance to create an impressive resume that highlights your skills."
    },
    {
      icon: "🎯",
      title: "Interview Preparation",
      desc: "Prepare for technical and HR interviews with expert guidance and mock interviews."
    },
    {
      icon: "💻",
      title: "Technical Training",
      desc: "Improve your technical knowledge with practical and industry-oriented training."
    },
    {
      icon: "🤝",
      title: "Career Guidance",
      desc: "Get career advice and guidance to identify the right opportunities."
    },
    {
      icon: "🏢",
      title: "Placement Assistance",
      desc: "Get assistance in connecting with potential recruiters and job opportunities."
    },
    {
      icon: "🗣️",
      title: "Communication Skills",
      desc: "Develop communication and personality skills to improve interview confidence."
    }
  ];

  const process = [
    ["01", "Skill Development", "Learn technical skills through practical training."],
    ["02", "Resume Preparation", "Build a professional and job-ready resume."],
    ["03", "Mock Interviews", "Practice technical and HR interview questions."],
    ["04", "Interview Opportunities", "Get assistance with relevant recruitment opportunities."]
  ];

  const companies = [
    "TCS",
    "Infosys",
    "Wipro",
    "HCL",
    "Accenture",
    "IBM",
    "Capgemini",
    "Tech Mahindra"
  ];

  const benefits = [
    "Industry-oriented technical training",
    "Professional resume preparation",
    "Mock interview sessions",
    "Personality development",
    "Career counselling",
    "Placement assistance"
  ];

  return (
    <div>

      {/* Hero Section */}

     
<section className="bg-light py-4 py-md-5">
  <div className="container py-3 py-md-4">
    <div className="row align-items-center">

      <div className="col-12 col-lg-7 text-center text-lg-start mb-4 mb-lg-0">

        <span style={{background: 'linear-gradient(135deg, #081c45, #123d93)', color: 'white'}} className="badge text-white p-2 mb-3">
          CAREER & PLACEMENT SUPPORT
        </span>

        <h1 className="display-5 display-md-4 fw-bold">
          Build Your Career With
          <span className="text-warning"> DUCAT</span>
        </h1>

        <p className="lead text-secondary mt-3">
          Take the next step towards your professional career.
          Develop industry-relevant skills and prepare for interviews.
        </p>

        <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-2 mt-4">

          <a style={{background: 'linear-gradient(135deg, #081c45, #123d93)', color: 'white'}} href="#placement-services"
            className="btn  btn-lg">
            Explore Services
          </a>

          <a href="#placement-enquiry"
            className="btn btn-outline-dark btn-lg">
            Contact Us
          </a>

        </div>

      </div>

      <div className="col-12 col-lg-5">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
          alt="Professional career development"
          className="img-fluid rounded shadow w-100"
        />
      </div>

    </div>
  </div>
</section>



      {/* Introduction Section */}

      <section className="container py-5 text-center">

        <h6 className="text-warning fw-bold">
          YOUR CAREER JOURNEY
        </h6>

        <h2 className="fw-bold mt-3">
          Turning Your Skills Into Career Opportunities
        </h2>

        <p className="text-secondary lead mt-3 mx-auto">
          At DUCAT, our placement assistance approach focuses on
          developing technical expertise, improving interview
          performance and preparing candidates for professional careers.
        </p>

      </section>


      {/* Placement Services */}

      <section className="bg-light py-5" id="placement-services">

        <div className="container">

          <div className="text-center mb-5">

            <h6 className="text-warning fw-bold">
              OUR PLACEMENT SERVICES
            </h6>

            <h2 className="fw-bold">
              Complete Career Support
            </h2>

            <p className="text-secondary">
              Everything you need to prepare for your professional journey.
            </p>

          </div>

          <div className="row g-4">

            {services.map((service, index) => (

              <div className="col-md-6 col-lg-4" key={index}>

                <div className="card border-0 shadow-sm h-100">

                  <div className="card-body p-4">

                    <h1>{service.icon}</h1>

                    <h4 className="fw-bold mt-3">
                      {service.title}
                    </h4>

                    <p className="text-secondary mt-3">
                      {service.desc}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* Why Choose DUCAT */}

      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4">

            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902"
              alt="Professional team"
              className="img-fluid rounded shadow"
            />

          </div>

          <div className="col-lg-6">

            <h6 className="text-warning fw-bold">
              WHY CHOOSE US
            </h6>

            <h2 className="fw-bold mt-3">
              Prepare Yourself For The Professional World
            </h2>

            <p className="text-secondary mt-3">
              We focus on developing the technical and professional
              skills required to prepare candidates for employment.
            </p>

            <div className="row mt-4">

              {benefits.map((benefit, index) => (

                <div className="col-md-6 mb-3" key={index}>

                  <p className="fw-semibold mb-0">
                    <span className="text-warning me-2">✓</span>
                    {benefit}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* Placement Process */}

      <section className="bg-light py-5">

        <div className="container text-center">

          <h6 className="text-warning fw-bold">
            OUR PROCESS
          </h6>

          <h2 className="fw-bold mt-2">
            Your Path To Career Success
          </h2>

          <div className="row g-4 mt-4">

            {process.map((item, index) => (

              <div className="col-md-6 col-lg-3" key={index}>

                <div className="card border-0 shadow-sm h-100 p-3">

                  <h1 className="text-warning fw-bold">
                    {item[0]}
                  </h1>

                  <h5 className="fw-bold">
                    {item[1]}
                  </h5>

                  <p className="text-secondary">
                    {item[2]}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* Hiring Companies */}

     
{/* Industry Connections Section */}
<section className="container-fluid py-5 bg-light">
  <div className="container">

    <div className="text-center mb-5">
      <h2 className="fw-bold display-5">
        Our Industry Connections
      </h2>
      <p className="text-muted">
        We connect students with leading companies and
        industry opportunities.
      </p>
    </div>

    <div className="row g-3 justify-content-center">

      {[
        "TCS",
        "Infosys",
        "Wipro",
        "HCL",
        "Accenture",
        "IBM",
        "Capgemini",
        "Tech Mahindra"
      ].map((company, index) => (
        <div
          className="col-6 col-sm-4 col-md-3 col-lg-3"
          key={index}
        >
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body d-flex align-items-center justify-content-center text-center p-3">
              <h5 className="fw-bold mb-0 text-primary">
                {company}
              </h5>
            </div>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>


      {/* Student Success */}

      <section className="bg-light py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h6 className="text-warning fw-bold">
              STUDENT SUCCESS
            </h6>

            <h2 className="fw-bold">
              Start Building Your Future Today
            </h2>

            <p className="text-secondary">
              Develop your skills and prepare for the opportunities ahead.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <h1>🎓</h1>
                  <h5 className="fw-bold">Learn New Skills</h5>
                  <p className="text-secondary">
                    Gain practical knowledge through technical training.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <h1>🚀</h1>
                  <h5 className="fw-bold">Improve Your Career</h5>
                  <p className="text-secondary">
                    Strengthen your professional and technical abilities.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body text-center p-4">
                  <h1>🏆</h1>
                  <h5 className="fw-bold">Achieve Your Goals</h5>
                  <p className="text-secondary">
                    Prepare confidently for your professional journey.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* Enquiry Form */}

      <section style={{background: 'linear-gradient(135deg, #081c45, #123d93)'}} className=" text-white py-5" id="placement-enquiry">

        <div className="container py-3">

          <div className="row align-items-center">

            <div className="col-lg-5 mb-4">

              <h6 className="text-warning fw-bold">
                GET IN TOUCH
              </h6>

              <h2 className="fw-bold mt-3">
                Ready To Start Your Career?
              </h2>

              <p className="text-white-50 mt-3">
                Connect with our team to learn more about
                career guidance, training and placement assistance.
              </p>

            </div>

            <div className="col-lg-7">

              <form
                className="bg-white text-dark rounded shadow p-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Your enquiry has been submitted successfully!");
                  e.target.reset();
                }}
              >

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter phone number"
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">
                      Qualification
                    </label>

                    <select
                      className="form-select"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select Qualification
                      </option>
                      <option>BCA</option>
                      <option>MCA</option>
                      <option>B.Tech</option>
                      <option>M.Tech</option>
                      <option>B.Sc</option>
                      <option>Other</option>
                    </select>

                  </div>

                  <div className="col-12 mb-3">

                    <label className="form-label fw-semibold">
                      Interested Course
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your course"
                    />

                  </div>

                  <div className="col-12 mb-3">

                    <label className="form-label fw-semibold">
                      Message
                    </label>

                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Write your message..."
                    ></textarea>

                  </div>

                  <div className="col-12">

                    <button style={{background: 'linear-gradient(135deg, #081c45, #123d93)', color: 'white'}}
                      type="submit"
                      className="btn  w-100 fw-bold py-2"
                    >
                      Submit Enquiry →
                    </button>

                  </div>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>
      <Footer/>
    </div>
  );
};

export default Place;
