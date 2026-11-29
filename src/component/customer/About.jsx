import { Link } from "react-router-dom"

export default function About() {
  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header page-hero">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <span className="hero-badge reveal-up">Why people choose us</span>
              <h1 className="text-white animated slideInDown">About LoCality</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center mb-0">
                  <li className="breadcrumb-item">
                    <Link className="text-white" to="/">
                      Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item text-white active" aria-current="page">
                    About
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container py-5 px-lg-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
              <p className="section-title text-secondary">
                About Us
                <span />
              </p>
              <h1 className="mb-4">Your neighborhood guide to trusted local services.</h1>
              <p className="mb-4">
                LoCality was built to make everyday local discovery easier. Instead of searching across scattered listings, residents can quickly find verified professionals and service providers nearby for home, family, and lifestyle needs.
              </p>
              <p className="mb-4">
                We connect people with trusted plumbers, electricians, cleaners, tutors, salons, repair shops, and more—making it simple to compare options, check availability, and book with confidence.
              </p>
              <div className="skill mb-4">
                <div className="d-flex justify-content-between">
                  <p className="mb-2">Trusted provider discovery</p>
                  <p className="mb-2">96%</p>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-primary" role="progressbar" aria-valuenow={96} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </div>
              <div className="skill mb-4">
                <div className="d-flex justify-content-between">
                  <p className="mb-2">Quick local booking</p>
                  <p className="mb-2">92%</p>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-secondary" role="progressbar" aria-valuenow={92} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </div>
              <div className="skill mb-4">
                <div className="d-flex justify-content-between">
                  <p className="mb-2">Community trust & support</p>
                  <p className="mb-2">98%</p>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-dark" role="progressbar" aria-valuenow={98} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow zoomIn" data-wow-delay="0.5s">
              <img className="img-fluid rounded-4 shadow" src="img/about.png" alt="About LoCality" />
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl bg-primary fact py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container py-5 px-lg-5">
          <div className="row g-4">
            <div className="col-md-6 col-lg-3 text-center wow fadeIn" data-wow-delay="0.1s">
              <i className="fa fa-map-marker-alt fa-3x text-secondary mb-3" />
              <h1 className="text-white mb-2" data-toggle="counter-up">50+</h1>
              <p className="text-white mb-0">Localities covered</p>
            </div>
            <div className="col-md-6 col-lg-3 text-center wow fadeIn" data-wow-delay="0.3s">
              <i className="fa fa-users-cog fa-3x text-secondary mb-3" />
              <h1 className="text-white mb-2" data-toggle="counter-up">1200+</h1>
              <p className="text-white mb-0">Verified providers</p>
            </div>
            <div className="col-md-6 col-lg-3 text-center wow fadeIn" data-wow-delay="0.5s">
              <i className="fa fa-star fa-3x text-secondary mb-3" />
              <h1 className="text-white mb-2" data-toggle="counter-up">4.9</h1>
              <p className="text-white mb-0">Average rating</p>
            </div>
            <div className="col-md-6 col-lg-3 text-center wow fadeIn" data-wow-delay="0.7s">
              <i className="fa fa-check fa-3x text-secondary mb-3" />
              <h1 className="text-white mb-2" data-toggle="counter-up">10k+</h1>
              <p className="text-white mb-0">Successful matches</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

