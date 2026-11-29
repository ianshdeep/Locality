export default function Project() {
  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header page-hero">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <span className="hero-badge reveal-up">Featured wins</span>
              <h1 className="text-white animated slideInDown">LoCality in action</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container py-5 px-lg-5">
          <div className="row g-4 portfolio-container">
            <div className="col-lg-4 col-md-6 portfolio-item first wow fadeInUp" data-wow-delay="0.1s">
              <div className="rounded overflow-hidden shadow-sm">
                <img className="img-fluid w-100" src="img/portfolio-1.jpg" alt="" />
                <div className="bg-light p-4">
                  <p className="text-primary fw-medium mb-2">Home services</p>
                  <h5 className="lh-base mb-0">Plumber match within 20 minutes</h5>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 portfolio-item second wow fadeInUp" data-wow-delay="0.3s">
              <div className="rounded overflow-hidden shadow-sm">
                <img className="img-fluid w-100" src="img/portfolio-2.jpg" alt="" />
                <div className="bg-light p-4">
                  <p className="text-primary fw-medium mb-2">Local shops</p>
                  <h5 className="lh-base mb-0">Trusted neighborhood service discovery</h5>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 portfolio-item first wow fadeInUp" data-wow-delay="0.5s">
              <div className="rounded overflow-hidden shadow-sm">
                <img className="img-fluid w-100" src="img/portfolio-3.jpg" alt="" />
                <div className="bg-light p-4">
                  <p className="text-primary fw-medium mb-2">Booking app</p>
                  <h5 className="lh-base mb-0">Seamless service requests and follow-ups</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
