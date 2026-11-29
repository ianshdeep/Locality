export default function Testimonial() {
  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header page-hero">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <span className="hero-badge reveal-up">People love us</span>
              <h1 className="text-white animated slideInDown">Testimonials</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container py-5 px-lg-5">
          <div className="row g-4">
            <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.1s">
              <div className="testimonial-item bg-light rounded p-4 shadow-sm">
                <p className="fs-5">
                  <i className="fa fa-quote-left fa-3x text-primary mt-n4 me-3" />
                  “I found a reliable electrician in my area within minutes. The whole experience felt easy and trustworthy.”
                </p>
                <div className="d-flex align-items-center mt-4">
                  <img className="img-fluid flex-shrink-0 rounded-circle" src="img/testimonial-1.jpg" style={{ width: 65, height: 65 }} />
                  <div className="ps-4">
                    <h5 className="mb-1">Aisha R.</h5>
                    <span>Homeowner</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.3s">
              <div className="testimonial-item bg-light rounded p-4 shadow-sm">
                <p className="fs-5">
                  <i className="fa fa-quote-left fa-3x text-primary mt-n4 me-3" />
                  “LoCality helped me discover a trustworthy tutor and a local salon nearby. It feels built for real life.”
                </p>
                <div className="d-flex align-items-center mt-4">
                  <img className="img-fluid flex-shrink-0 rounded-circle" src="img/testimonial-2.jpg" style={{ width: 65, height: 65 }} />
                  <div className="ps-4">
                    <h5 className="mb-1">Rahul K.</h5>
                    <span>Parent</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.5s">
              <div className="testimonial-item bg-light rounded p-4 shadow-sm">
                <p className="fs-5">
                  <i className="fa fa-quote-left fa-3x text-primary mt-n4 me-3" />
                  “The search is fast, the providers are local, and the filters help me find exactly what I need without wasted time.”
                </p>
                <div className="d-flex align-items-center mt-4">
                  <img className="img-fluid flex-shrink-0 rounded-circle" src="img/testimonial-3.jpg" style={{ width: 65, height: 65 }} />
                  <div className="ps-4">
                    <h5 className="mb-1">Neha S.</h5>
                    <span>Small business owner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
