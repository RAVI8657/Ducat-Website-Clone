import React from 'react'

function Questions() {
  return (
      <div className='container my-5 text-center w-75 d-flex flex-column bg-light-subtle'>
    <div>
      <h1 className="fw-bold mb-1 my-3">
        <span style={{ color: '#0b2046', fontSize:'3.5rem' ,fontWeight: '1200px'}}>Frequently Asked</span>
        <span style={{ color: '#1fa2ff',fontSize:'3.5rem' ,fontWeight: '1200px' }}> Questions</span>
      </h1>
      <p className="text-dark mb-2">Everything you need to know before getting started</p>
      </div>
        <div className="accordion accordion-flush rounded-4 bg-light-subtle" id="accordionFlushExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>What courses does Ducat offer ?</span> 
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify">Ducat offers industry-oriented IT and AI training courses including Data Science, Machine Learning, Artificial Intelligence, Cyber Security, Full Stack Development (MERN, MEAN, Java), Cloud Computing (AWS, Azure), DevOps, Python, Digital Marketing, UI/UX, and Software Testing. All courses are designed according to current industry requirements and job market demand.</div>
    </div>
  </div>
  <div className="accordion-item my-3 rounded-4">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Does Ducat provides placement assistance ?</span> 
      </button>
    </h2>
    <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Yes. Ducat provides 100% placement assistance including interview preparation, resume building, mock interviews, and direct company referrals. Many students have been placed in reputed IT companies after completing their training.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
       <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Why Should i Choose Ducat over other Institutes ?</span> 
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body">Ducat stands out because of experienced trainers with industry background, practical hands-on training approach, updated curriculum including Generative AI, live projects and real-world case studies, and a dedicated placement support team. This combination ensures students are job-ready, not just certificate holders.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFour" aria-expanded="false" aria-controls="flush-collapseFour">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Are the trainers are experienced industy professionals ?</span> 
      </button>
    </h2>
    <div id="flush-collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify">Yes. Trainers at Ducat have real-world industry experience and expertise in their respective domains. They provide practical exposure, real-time project guidance, and mentorship to students.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFive" aria-expanded="false" aria-controls="flush-collapseFive">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Do you provide certifications after course completion ?</span> 
      </button>
    </h2>
    <div id="flush-collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify"> Yes. Students receive a course completion certificate from Ducat. Some programs also prepare students for globally recognized certifications such as AWS, Azure, and Cyber Security certifications.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseSix" aria-expanded="false" aria-controls="flush-collapseSix">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Are there live projects including in the training ?</span> 
      </button>
    </h2>
    <div id="flush-collapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify">Yes. Most courses include live projects and case studies to ensure students gain practical experience and industry-ready skills.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseSeven" aria-expanded="false" aria-controls="flush-collapseSeven">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Does Ducat offer courses in Artificial Intelligence And Generative AI ?</span> 
      </button>
    </h2>
    <div id="flush-collapseSeven" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify">Yes. Ducat offers updated programs that include Artificial Intelligence, Machine Learning, and Generative AI technologies to ensure students stay aligned with the latest industry trends.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseEight" aria-expanded="false" aria-controls="flush-collapseEight">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Is Ducat suitable for beginners ?</span> 
      </button>
    </h2>
    <div id="flush-collapseEight" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify"> Yes. Ducat offers beginner-friendly programs as well as advanced professional-level courses. Counseling sessions help students choose the right level.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseNine" aria-expanded="false" aria-controls="flush-collapseNine">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>What makes Ducat job oriented ?</span> 
      </button>
    </h2>
    <div id="flush-collapseNine" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify">Ducat focuses on practical lab training, real-time project implementation, mock interviews, soft skills development, and placement drives. This structured approach improves employability and career growth opportunities.</div>
    </div>
  </div>
  <div className="accordion-item my-3">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTen" aria-expanded="false" aria-controls="flush-collapseTen">
        <span className='fw-bold' style={{color: 'rgb(0, 0, 0)'}}>Are weekend And evening batches available ?</span> 
      </button>
    </h2>
    <div id="flush-collapseTen" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body align-content-justify">Yes. Weekend and evening batches are available for working professionals and college students.</div>
    </div>
  </div>

      </div>
      </div>
  )
}

export default Questions
