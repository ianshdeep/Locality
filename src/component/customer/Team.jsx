export default function Team() {
  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header page-hero">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <span className="hero-badge reveal-up">Meet the people</span>
              <h1 className="text-white animated slideInDown">Our Locality Team</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container py-5 px-lg-5">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6 wow fadeInUp">
              <div className="team-item bg-light rounded">
                <div className="text-center border-bottom p-5">
                  <div className="team-initials mx-auto mb-4">AS</div>
                  <h5>Anshdeep Singh</h5>
                  <span>Founder &amp; Developer</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 wow fadeInUp">
              <div className="team-item bg-light rounded">
                <div className="text-center border-bottom p-5">
                  <div className="team-initials mx-auto mb-4">D</div>
                  <h5>Dishant</h5>
                  <span>Supporter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
