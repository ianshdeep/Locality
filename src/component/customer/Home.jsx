export default function Home({ openSignup }) {
  return (
        <>
  {/* Hero Start */}
  <div className="container-xxl hero-header">
    <div className="container px-lg-5">
      <div className="row g-6 align-items-center">
        <div className="col-lg-6 text-center text-lg-start">
          <span className="hero-badge reveal-up">Trusted local experts</span>
          <h1 className="text-white mb-3 hero-title reveal-up">
            Discover services in your LoCality in seconds.
          </h1>
          <p className="text-white pb-2 hero-copy reveal-up">
            LoCality helps residents browse nearby plumbers, electricians, shops, tutors, and more while giving providers a simple way to list what they offer.
          </p>
          <div className="input-group input-group-lg mb-4 hero-search reveal-up">
            <input
              type="text"
              className="form-control rounded-pill border-0"
              placeholder="Search services in your locality"
              aria-label="Search services"
              onFocus={openSignup}
              onClick={openSignup}
            />
            <button className="btn btn-secondary rounded-pill ms-2 px-4" type="button" onClick={openSignup}>
              Search
            </button>
          </div>
          <div className="hero-stats reveal-up">
            <span><strong>15k+</strong> local listings</span>
            <span><strong>4.9/5</strong> user rating</span>
          </div>
        </div>
        <div className="col-lg-6 text-center text-lg-center">
          <div className="hero-visual reveal-up">
            <div className="floating-card card-one">
              <span>Verified</span>
              <strong>2,500+</strong>
              <small>Trusted providers</small>
            </div>
            <div className="floating-card card-two">
              <span>Today</span>
              <strong>24 min</strong>
              <small>Avg. response</small>
            </div>
            <img
              className="img-fluid hero-image"
              src="img/hero.png"
              alt="Hero"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hero End */}
  {/* Feature Start */}
  <div className="container-xxl py-5">
    <div className="container py-5 px-lg-5">
      <div className="row g-4">
        <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.1s">
          <div className="feature-item bg-light rounded text-center p-4">
            <i className="fa fa-3x fa-map-marked-alt text-primary mb-4" />
            <h5 className="mb-3">Smart local search</h5>
            <p className="m-0">
              Search nearby services by area, category, and trust rating to find the right fit quickly.
            </p>
          </div>
        </div>
        <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.3s">
          <div className="feature-item bg-light rounded text-center p-4">
            <i className="fa fa-3x fa-shield-alt text-primary mb-4" />
            <h5 className="mb-3">Verified providers</h5>
            <p className="m-0">
              Explore listings backed by reviews, ratings, and community trust before you book.
            </p>
          </div>
        </div>
        <div className="col-lg-4 wow fadeInUp" data-wow-delay="0.5s">
          <div className="feature-item bg-light rounded text-center p-4">
            <i className="fa fa-3x fa-calendar-check text-primary mb-4" />
            <h5 className="mb-3">Fast booking</h5>
            <p className="m-0">
              Connect with service professionals in minutes and manage requests with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Feature End */}
  {/* About Start */}
  <div className="container-xxl py-5">
    <div className="container py-5 px-lg-5">
      <div className="row g-5 align-items-center">
        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
          <p className="section-title text-secondary">
            About Us
            <span />
          </p>
          <h1 className="mb-5">
            A smarter way to discover trusted services in your neighborhood.
          </h1>
          <p className="mb-4">
            LoCality helps residents quickly find nearby professionals for everyday needs—from home repairs and cleaning to learning, wellness, and shopping—without the hassle of endless searching.
          </p>
          <div className="skill mb-4">
            <div className="d-flex justify-content-between">
              <p className="mb-2">Verified providers</p>
              <p className="mb-2">96%</p>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-primary"
                role="progressbar"
                aria-valuenow={96}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
          <div className="skill mb-4">
            <div className="d-flex justify-content-between">
              <p className="mb-2">Fast local matching</p>
              <p className="mb-2">92%</p>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-secondary"
                role="progressbar"
                aria-valuenow={92}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
          <div className="skill mb-4">
            <div className="d-flex justify-content-between">
              <p className="mb-2">Customer trust</p>
              <p className="mb-2">98%</p>
            </div>
            <div className="progress">
              <div
                className="progress-bar bg-dark"
                role="progressbar"
                aria-valuenow={98}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
          <a
            href=""
            className="btn btn-primary py-sm-3 px-sm-5 rounded-pill mt-3"
          >
            Read More
          </a>
        </div>
        <div className="col-lg-6">
          <img
            className="img-fluid wow zoomIn"
            data-wow-delay="0.5s"
            src="img/about.png"
          />
        </div>
      </div>
    </div>
  </div>
  {/* About End */}
  {/* Facts Start */}
  <div
    className="container-xxl bg-primary fact py-5 wow fadeInUp"
    data-wow-delay="0.1s"
  >
    <div className="container py-5 px-lg-5">
      <div className="row g-4">
        <div
          className="col-md-6 col-lg-3 text-center wow fadeIn"
          data-wow-delay="0.1s"
        >
          <i className="fa fa-map-marker-alt fa-3x text-secondary mb-3" />
          <h1 className="text-white mb-2" data-toggle="counter-up">
            50+
          </h1>
          <p className="text-white mb-0">Localities covered</p>
        </div>
        <div
          className="col-md-6 col-lg-3 text-center wow fadeIn"
          data-wow-delay="0.3s"
        >
          <i className="fa fa-users-cog fa-3x text-secondary mb-3" />
          <h1 className="text-white mb-2" data-toggle="counter-up">
            1200+
          </h1>
          <p className="text-white mb-0">Verified providers</p>
        </div>
        <div
          className="col-md-6 col-lg-3 text-center wow fadeIn"
          data-wow-delay="0.5s"
        >
          <i className="fa fa-star fa-3x text-secondary mb-3" />
          <h1 className="text-white mb-2" data-toggle="counter-up">
            4.9
          </h1>
          <p className="text-white mb-0">Average rating</p>
        </div>
        <div
          className="col-md-6 col-lg-3 text-center wow fadeIn"
          data-wow-delay="0.7s"
        >
          <i className="fa fa-check fa-3x text-secondary mb-3" />
          <h1 className="text-white mb-2" data-toggle="counter-up">
            10k+
          </h1>
          <p className="text-white mb-0">Successful matches</p>
        </div>
      </div>
    </div>
  </div>
  {/* Facts End */}
  {/* Service Start */}
  <div className="container-xxl py-5">
    <div className="container py-5 px-lg-5">
      <div className="wow fadeInUp" data-wow-delay="0.1s">
        <p className="section-title text-secondary justify-content-center">
          <span />
          Our Services
          <span />
        </p>
        <h1 className="text-center mb-5">Everything you need, right around you</h1>
      </div>
      <div className="row g-4">
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
          <div className="service-item d-flex flex-column text-center rounded">
            <div className="service-icon flex-shrink-0">
              <i className="fa fa-wrench fa-2x" />
            </div>
            <h5 className="mb-3">Home Repairs</h5>
            <p className="m-0">
              Book trusted plumbers, electricians, carpenters, and technicians for quick fixes at home.
            </p>
            <a className="btn btn-square" href="">
              <i className="fa fa-arrow-right" />
            </a>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
          <div className="service-item d-flex flex-column text-center rounded">
            <div className="service-icon flex-shrink-0">
              <i className="fa fa-broom fa-2x" />
            </div>
            <h5 className="mb-3">Daily Support</h5>
            <p className="m-0">
              Find cleaners, movers, tutors, and everyday helpers for the tasks that matter most.
            </p>
            <a className="btn btn-square" href="">
              <i className="fa fa-arrow-right" />
            </a>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
          <div className="service-item d-flex flex-column text-center rounded">
            <div className="service-icon flex-shrink-0">
              <i className="fa fa-store fa-2x" />
            </div>
            <h5 className="mb-3">Local Businesses</h5>
            <p className="m-0">
              Discover reliable salons, repair shops, and neighborhood businesses with community reviews.
            </p>
            <a className="btn btn-square" href="">
              <i className="fa fa-arrow-right" />
            </a>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
          <div className="service-item d-flex flex-column text-center rounded">
            <div className="service-icon flex-shrink-0">
              <i className="fa fa-user-graduate fa-2x" />
            </div>
            <h5 className="mb-3">Learning Services</h5>
            <p className="m-0">
              Explore tutors and coaching experts in your area to support home, school, and personal growth.
            </p>
            <a className="btn btn-square" href="">
              <i className="fa fa-arrow-right" />
            </a>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
          <div className="service-item d-flex flex-column text-center rounded">
            <div className="service-icon flex-shrink-0">
              <i className="fa fa-heart fa-2x" />
            </div>
            <h5 className="mb-3">Wellness &amp; Care</h5>
            <p className="m-0">
              Connect with caregivers, wellness experts, and trusted services focused on comfort and care.
            </p>
            <a className="btn btn-square" href="">
              <i className="fa fa-arrow-right" />
            </a>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
          <div className="service-item d-flex flex-column text-center rounded">
            <div className="service-icon flex-shrink-0">
              <i className="fa fa-hands-helping fa-2x" />
            </div>
            <h5 className="mb-3">Trusted Support</h5>
            <p className="m-0">
              Get matched with reliable professionals backed by genuine reviews and local reputation.
            </p>
            <a className="btn btn-square" href="">
              <i className="fa fa-arrow-right" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Service End */}
  {/* Newsletter Start */}
  <div
    className="container-xxl bg-primary newsletter py-5 wow fadeInUp"
    data-wow-delay="0.1s"
  >
    <div className="container py-5 px-lg-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 text-center">
          <p className="section-title text-white justify-content-center">
            <span />
            Newsletter
            <span />
          </p>
          <h1 className="text-center text-white mb-4">Stay connected with your local community</h1>
          <p className="text-white mb-4">
            Get fresh updates on trusted local providers, neighborhood offers, and easy ways to discover services near you.
          </p>
          <div className="position-relative w-100 mt-3">
            <input
              className="form-control border-0 rounded-pill w-100 ps-4 pe-5"
              type="text"
              placeholder="Enter Your Email"
              style={{ height: 48 }}
            />
            <button
              type="button"
              className="btn shadow-none position-absolute top-0 end-0 mt-1 me-2"
            >
              <i className="fa fa-paper-plane text-primary fs-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Newsletter End */}
  {/* Projects Start */}
  <div className="container-xxl py-5">
    <div className="container py-5 px-lg-5">
      <div className="wow fadeInUp" data-wow-delay="0.1s">
        <p className="section-title text-secondary justify-content-center">
          <span />
          Our Projects
          <span />
        </p>
        <h1 className="text-center mb-5">How LoCality is helping communities</h1>
      </div>
      <div className="row mt-n2 wow fadeInUp" data-wow-delay="0.3s">
        <div className="col-12 text-center">
          <ul className="list-inline mb-5" id="portfolio-flters">
            <li className="mx-2 active" data-filter="*">
              All
            </li>
            <li className="mx-2" data-filter=".first">
              Home Care
            </li>
            <li className="mx-2" data-filter=".second">
              Local Business
            </li>
          </ul>
        </div>
      </div>
      <div className="row g-4 portfolio-container">
        <div
          className="col-lg-4 col-md-6 portfolio-item first wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <div className="rounded overflow-hidden">
            <div className="position-relative overflow-hidden">
              <img
                className="img-fluid w-100"
                src="img/portfolio-1.jpg"
                alt=""
              />
              <div className="portfolio-overlay">
                <a
                  className="btn btn-square btn-outline-light mx-1"
                  href="img/portfolio-1.jpg"
                  data-lightbox="portfolio"
                >
                  <i className="fa fa-eye" />
                </a>
                <a className="btn btn-square btn-outline-light mx-1" href="">
                  <i className="fa fa-link" />
                </a>
              </div>
            </div>
            <div className="bg-light p-4">
              <p className="text-primary fw-medium mb-2">Home services</p>
              <h5 className="lh-base mb-0">
                Fast electrician and repair bookings in local neighborhoods
              </h5>
            </div>
          </div>
        </div>
        <div
          className="col-lg-4 col-md-6 portfolio-item second wow fadeInUp"
          data-wow-delay="0.3s"
        >
          <div className="rounded overflow-hidden">
            <div className="position-relative overflow-hidden">
              <img
                className="img-fluid w-100"
                src="img/portfolio-2.jpg"
                alt=""
              />
              <div className="portfolio-overlay">
                <a
                  className="btn btn-square btn-outline-light mx-1"
                  href="img/portfolio-2.jpg"
                  data-lightbox="portfolio"
                >
                  <i className="fa fa-eye" />
                </a>
                <a className="btn btn-square btn-outline-light mx-1" href="">
                  <i className="fa fa-link" />
                </a>
              </div>
            </div>
            <div className="bg-light p-4">
              <p className="text-primary fw-medium mb-2">Local business</p>
              <h5 className="lh-base mb-0">
                Trust-based listings helping residents discover nearby shops
              </h5>
            </div>
          </div>
        </div>
        <div
          className="col-lg-4 col-md-6 portfolio-item first wow fadeInUp"
          data-wow-delay="0.5s"
        >
          <div className="rounded overflow-hidden">
            <div className="position-relative overflow-hidden">
              <img
                className="img-fluid w-100"
                src="img/portfolio-3.jpg"
                alt=""
              />
              <div className="portfolio-overlay">
                <a
                  className="btn btn-square btn-outline-light mx-1"
                  href="img/portfolio-3.jpg"
                  data-lightbox="portfolio"
                >
                  <i className="fa fa-eye" />
                </a>
                <a className="btn btn-square btn-outline-light mx-1" href="">
                  <i className="fa fa-link" />
                </a>
              </div>
            </div>
            <div className="bg-light p-4">
              <p className="text-primary fw-medium mb-2">Booking flow</p>
              <h5 className="lh-base mb-0">
                Simple service request management from search to confirmation
              </h5>
            </div>
          </div>
        </div>
        <div
          className="col-lg-4 col-md-6 portfolio-item second wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <div className="rounded overflow-hidden">
            <div className="position-relative overflow-hidden">
              <img
                className="img-fluid w-100"
                src="img/portfolio-4.jpg"
                alt=""
              />
              <div className="portfolio-overlay">
                <a
                  className="btn btn-square btn-outline-light mx-1"
                  href="img/portfolio-4.jpg"
                  data-lightbox="portfolio"
                >
                  <i className="fa fa-eye" />
                </a>
                <a className="btn btn-square btn-outline-light mx-1" href="">
                  <i className="fa fa-link" />
                </a>
              </div>
            </div>
            <div className="bg-light p-4">
              <p className="text-primary fw-medium mb-2">Trusted support</p>
              <h5 className="lh-base mb-0">
                Matching residents with reliable local professionals every day
              </h5>
            </div>
          </div>
        </div>
        <div
          className="col-lg-4 col-md-6 portfolio-item first wow fadeInUp"
          data-wow-delay="0.3s"
        >
          <div className="rounded overflow-hidden">
            <div className="position-relative overflow-hidden">
              <img
                className="img-fluid w-100"
                src="img/portfolio-5.jpg"
                alt=""
              />
              <div className="portfolio-overlay">
                <a
                  className="btn btn-square btn-outline-light mx-1"
                  href="img/portfolio-5.jpg"
                  data-lightbox="portfolio"
                >
                  <i className="fa fa-eye" />
                </a>
                <a className="btn btn-square btn-outline-light mx-1" href="">
                  <i className="fa fa-link" />
                </a>
              </div>
            </div>
            <div className="bg-light p-4">
              <p className="text-primary fw-medium mb-2">Community care</p>
              <h5 className="lh-base mb-0">
                Helping families find dependable support in their own locality
              </h5>
            </div>
          </div>
        </div>
        <div
          className="col-lg-4 col-md-6 portfolio-item second wow fadeInUp"
          data-wow-delay="0.5s"
        >
          <div className="rounded overflow-hidden">
            <div className="position-relative overflow-hidden">
              <img
                className="img-fluid w-100"
                src="img/portfolio-6.jpg"
                alt=""
              />
              <div className="portfolio-overlay">
                <a
                  className="btn btn-square btn-outline-light mx-1"
                  href="img/portfolio-6.jpg"
                  data-lightbox="portfolio"
                >
                  <i className="fa fa-eye" />
                </a>
                <a className="btn btn-square btn-outline-light mx-1" href="">
                  <i className="fa fa-link" />
                </a>
              </div>
            </div>
            <div className="bg-light p-4">
              <p className="text-primary fw-medium mb-2">Neighborhood growth</p>
              <h5 className="lh-base mb-0">
                Driving discovery for trusted service providers near home
              </h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Projects End */}
  {/* Testimonial Start */}
  <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
    <div className="container py-5 px-lg-5">
      <p className="section-title text-secondary justify-content-center">
        <span />
        Testimonial
        <span />
      </p>
      <h1 className="text-center mb-5">What our community says</h1>
      <div className="owl-carousel testimonial-carousel">
        <div className="testimonial-item bg-light rounded my-4">
          <p className="fs-5">
            <i className="fa fa-quote-left fa-4x text-primary mt-n4 me-3" />
            “I found a reliable electrician in minutes. The process was simple, quick, and genuinely helpful.”
          </p>
          <div className="d-flex align-items-center">
            <img
              className="img-fluid flex-shrink-0 rounded-circle"
              src="img/testimonial-1.jpg"
              style={{ width: 65, height: 65 }}
            />
            <div className="ps-4">
              <h5 className="mb-1">Aisha R.</h5>
              <span>Homeowner</span>
            </div>
          </div>
        </div>
        <div className="testimonial-item bg-light rounded my-4">
          <p className="fs-5">
            <i className="fa fa-quote-left fa-4x text-primary mt-n4 me-3" />
            “LoCality made it easy to discover a local tutor and other services near me without wasting time.”
          </p>
          <div className="d-flex align-items-center">
            <img
              className="img-fluid flex-shrink-0 rounded-circle"
              src="img/testimonial-2.jpg"
              style={{ width: 65, height: 65 }}
            />
            <div className="ps-4">
              <h5 className="mb-1">Rahul K.</h5>
              <span>Parent</span>
            </div>
          </div>
        </div>
        <div className="testimonial-item bg-light rounded my-4">
          <p className="fs-5">
            <i className="fa fa-quote-left fa-4x text-primary mt-n4 me-3" />
            “It feels built for real life—local, trusted, and fast. We now use it to find services in our neighborhood.”
          </p>
          <div className="d-flex align-items-center">
            <img
              className="img-fluid flex-shrink-0 rounded-circle"
              src="img/testimonial-3.jpg"
              style={{ width: 65, height: 65 }}
            />
            <div className="ps-4">
              <h5 className="mb-1">Neha S.</h5>
              <span>Small business owner</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Testimonial End */}
  {/* Team Start */}
  <div className="container-xxl py-5">
    <div className="container py-5 px-lg-5">
      <div className="wow fadeInUp" data-wow-delay="0.1s">
        <p className="section-title text-secondary justify-content-center">
          <span />
          Our Team
          <span />
        </p>
        <h1 className="text-center mb-5">The people behind LoCality</h1>
      </div>
      <div className="row g-4">
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
          <div className="team-item bg-light rounded">
            <div className="text-center border-bottom p-5">
              <div className="team-initials mx-auto mb-4">AS</div>
              <h5>Anshdeep Singh</h5>
              <span>Founder &amp; Developer</span>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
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
  {/* Team End */}
    </>
  )
}
