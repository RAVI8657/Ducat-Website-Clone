
import React from "react";
import Footer from "../Footer";

const Corpor = () => {

  const courses = [
    {
      icon: "💻",
      title: "Software Development",
      description: "Enhance employee skills in modern programming languages and software development.",
      technologies: "Java, Python, C++, .NET"
    },
    {
      icon: "🌐",
      title: "Web Development",
      description: "Train your employees in modern frontend and backend development technologies.",
      technologies: "HTML, CSS, JavaScript, React, Node.js"
    },
    {
      icon: "📊",
      title: "Data Science & AI",
      description: "Develop data analytics and artificial intelligence skills for your workforce.",
      technologies: "Python, AI, Machine Learning, Power BI"
    },
    {
      icon: "☁️",
      title: "Cloud Computing",
      description: "Build expertise in cloud platforms and modern infrastructure technologies.",
      technologies: "AWS, Azure, Docker, Kubernetes"
    },
    {
      icon: "🔐",
      title: "Cyber Security",
      description: "Improve organizational security with practical cybersecurity training.",
      technologies: "Ethical Hacking, Network Security"
    },
    {
      icon: "📱",
      title: "Mobile Development",
      description: "Prepare employees to develop modern mobile applications.",
      technologies: "Android, Flutter, React Native"
    }
  ];

  const benefits = [
    "Experienced Industry Trainers",
    "Customized Training Programs",
    "Practical Learning Approach",
    "Flexible Training Schedules",
    "Online & Classroom Training",
    "Industry Relevant Curriculum"
  ];

  return (
    <div>

      {/* Hero Section */}
      <section className="bg-light py-5">
        <div className="container py-4">
          <div className="row align-items-center">

            <div className="col-lg-7 mb-4 mb-lg-0">

              <span style={{background: 'linear-gradient(135deg, #081c45, #123d93)'}} className="badge  text-white mb-3 p-2">
                CORPORATE TRAINING SOLUTIONS
              </span>

              <h1 className="display-4 fw-bold">
                Empower Your Workforce
                <span className="text-warning"> With Future-Ready Skills</span>
              </h1>

              <p className="lead text-secondary mt-3">
                Transform your organization with industry-focused
                corporate training programs designed to improve
                employee performance and business productivity.
              </p>

              <a style={{background: 'linear-gradient(135deg, #081c45, #123d93)', color: 'white'}} href="#enquiry" className="btn  btn-lg mt-3 me-2">
                Get Corporate Training
              </a>

              <a href="#programs" className="btn btn-outline-dark btn-lg mt-3">
                Explore Programs
              </a>

            </div>

            <div className="col-lg-5">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902"
                alt="Corporate training"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container py-5 text-center">

        <h6 className="text-warning fw-bold">
          ABOUT CORPORATE TRAINING
        </h6>

        <h2 className="fw-bold mt-3">
          Building Skilled Teams for Business Excellence
        </h2>

        <p className="text-secondary lead mt-3 mx-auto">
          DUCAT corporate training solutions help organizations
          develop technical expertise, improve employee capabilities
          and stay competitive in the technology industry.
        </p>

      </section>

      {/* Courses */}
      <section className="bg-light py-5" id="programs">
        <div className="container">

          <div className="text-center mb-5">
            <h6 className="text-warning fw-bold">
              OUR EXPERTISE
            </h6>

            <h2 className="fw-bold">
              Corporate Training Programs
            </h2>

            <p className="text-secondary">
              Explore our industry-oriented technical training programs.
            </p>
          </div>

          <div className="row g-4">

            {courses.map((course, index) => (

              <div className="col-md-6 col-lg-4" key={index}>

                <div className="card border-0 shadow-sm h-100">

                  <div className="card-body p-4">

                    <h1>{course.icon}</h1>

                    <h4 className="fw-bold mt-3">
                      {course.title}
                    </h4>

                    <p className="text-secondary mt-3">
                      {course.description}
                    </p>

                    <div className="bg-light rounded p-3">
                      <strong>Technologies:</strong>

                      <p className="text-secondary mb-0 mt-2">
                        {course.technologies}
                      </p>
                    </div>

                    <a
                      href="#enquiry"
                      className="btn btn-outline-warning mt-4"
                    >
                      Enquire Now →
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Team collaboration"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">

            <h6 className="text-warning fw-bold">
              WHY CHOOSE DUCAT
            </h6>

            <h2 className="fw-bold mt-3">
              Develop Your Team With Industry-Oriented Training
            </h2>

            <p className="text-secondary mt-3">
              We combine technical knowledge with practical
              learning to help organizations build capable teams.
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

      {/* Training Process */}
      <section className="bg-light py-5">

        <div className="container text-center">

          <h6 className="text-warning fw-bold">
            HOW IT WORKS
          </h6>

          <h2 className="fw-bold mt-2">
            Our Corporate Training Process
          </h2>

          <div className="row g-4 mt-4">

            {[
              ["01", "Understand Requirements", "Understand the company's training needs."],
              ["02", "Customized Planning", "Create a suitable training program."],
              ["03", "Training Delivery", "Provide practical learning sessions."],
              ["04", "Performance Evaluation", "Evaluate employee skill development."]
            ].map((item, index) => (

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

      {/* Enquiry Form */}
      <section className="bg-dark text-white py-5" id="enquiry">

        <div className="container py-3">

          <div className="row align-items-center">

            <div className="col-lg-5 mb-4">

              <h6 className="text-warning fw-bold">
                LET'S CONNECT
              </h6>

              <h2 className="fw-bold mt-3">
                Train Your Team. Grow Your Business.
              </h2>

              <p className="text-white-50 mt-3">
                Looking for customized corporate training?
                Share your requirements with us and our team
                will help you explore suitable training solutions.
              </p>

            </div>

            <div className="col-lg-7">

              <form
                className="bg-white text-dark rounded shadow p-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Your enquiry has been submitted!");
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
                      Company Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Company name"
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
                      placeholder="Enter email"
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

                  <div className="col-12 mb-3">
                    <label className="form-label fw-semibold">
                      Training Requirement
                    </label>

                    <select className="form-select" required defaultValue="">
                      <option value="" disabled>
                        Select Training Program
                      </option>
                      <option>Software Development</option>
                      <option>Web Development</option>
                      <option>Data Science & AI</option>
                      <option>Cloud Computing</option>
                      <option>Cyber Security</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-12 mb-3">
                    <label className="form-label fw-semibold">
                      Message
                    </label>

                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Write your requirements..."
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

export default Corpor;
