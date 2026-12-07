import React from 'react';
import { Link } from 'react-router-dom';

const steps = [
  {
    num: '01',
    title: 'Enroll',
    desc: 'Choose your course and complete in 2 minutes. Get instant access.',
    icon: 'bi-person-plus',
    bg: '#0084ff',
  },
  {
    num: '02',
    title: 'Learn',
    desc: 'Live mentoring, recorded sessions, and AI-powered doubt resolution 24×7.',
    icon: 'bi-book',
    bg: '#e25c3d',
  },
  {
    num: '03',
    title: 'Build Projects',
    desc: '10+ real-world portfolio projects with elite industry mentors.',
    icon: 'bi-code-slash',
    bg: '#2563eb',
  },
  {
    num: '04',
    title: 'Get Placed',
    desc: 'Interview prep & placement support at 800+ hiring companies.',
    icon: 'bi-briefcase',
    bg: '#059669',
  },
];

 function Work() {
  return (
    <section className="container text-center py-5 d-flex flex-column">
        <div>
      <h1 className="fw-bold mb-1">
        <span style={{ color: '#0b2046', fontSize:'4rem' ,fontWeight: '900px'}}>How It </span>
        <span style={{ color: '#1fa2ff',fontSize:'4rem' ,fontWeight: '900px' }}>Works</span>
      </h1>
      <p className="text-secondary small mb-5">
        Your journey from enrollment to placement in 4 simple steps
      </p>
      </div>

      {/* Steps Row with Line */}
      <div className="position-relative mb-5">
        {/* Connecting line */}
        <div
          className="position-absolute w-75 start-50 translate-middle-x d-none d-md-block"
          style={{ height: '2px', backgroundColor: '#cbd5e1', top: '28px', zIndex: 0 }}
        />

        <div className="row g-4 justify-content-center position-relative" style={{ zIndex: 1 }}>
          {steps.map((item, index) => (
            <div key={index} className="col-12 col-sm-6 col-md-3 d-flex flex-column align-items-center">
              {/* Logo Circle */}
              <div
                className="rounded-circle d-flex align-items-center justify-content-center text-white mb-2 custom-card shadow-sm "
                style={{
                  width: '56px',
                  height: '56px',
                  backgroundColor: item.bg,
                  outline: '4px solid #fff',
                  fontSize: '1.3rem',
                }}
              >
                <i className={`bi ${item.icon}`}></i>
              </div>

              {/* Texts */}
              <span className="text-secondary small fw-semibold">{item.num}</span>
              <h6 className="fw-bold text-dark mt-1 mb-2">{item.title}</h6>
              <p className="text-muted small px-3 mb-0" style={{ lineHeight: '1.4' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
        <button
        type="button"
        className="btn btn-primary px-4 mt-5 py-2 fw-semibold rounded-2 custom-card shadow-sm"
        style={{ backgroundColor: '#0084ff', borderColor: '#0084ff' }}><Link to="/cont" style={{color: 'white', textDecoration: 'none'}}>Find Your Journey Today</Link></button>
      </div>

    </section>
  );
}
export default Work