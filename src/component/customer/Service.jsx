export default function Service() {
  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header page-hero">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <span className="hero-badge reveal-up">Everything nearby</span>
              <h1 className="text-white animated slideInDown">Local services for everyday life</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container py-5 px-lg-5">
          <div className="row g-4">
            <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.1s">
              <div className="feature-item bg-light rounded text-center p-4">
                <i className="fa fa-3x fa-wrench text-primary mb-4" />
                <h5 className="mb-3">Home Repairs</h5>
                <p className="m-0">Find trusted plumbers, electricians, carpenters, and appliance technicians near you.</p>
              </div>
            </div>
            <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.3s">
              <div className="feature-item bg-light rounded text-center p-4">
                <i className="fa fa-3x fa-broom text-primary mb-4" />
                <h5 className="mb-3">Daily Support</h5>
                <p className="m-0">Book cleaners, movers, tutors, and family support services with quick local access.</p>
              </div>
            </div>
            <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.5s">
              <div className="feature-item bg-light rounded text-center p-4">
                <i className="fa fa-3x fa-store text-primary mb-4" />
                <h5 className="mb-3">Local Businesses</h5>
                <p className="m-0">Discover shops, salons, cafes, and service providers that serve your neighborhood.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
