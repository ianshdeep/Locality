export default function Contact() {
  return (
    <>
      <div className="container-xxl py-5 bg-primary hero-header page-hero">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">
              <span className="hero-badge reveal-up">Need help?</span>
              <h1 className="text-white animated slideInDown">Contact LoCality</h1>
              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container py-5 px-lg-5">
          <div className="row g-4 align-items-start">
            <div className="col-lg-6 wow fadeInUp">
              <h4 className="mb-3">Let’s connect you with the right local service</h4>
              <p className="mb-4">Need support, want to list your business, or have a question about using LoCality? We’re here to help.</p>
              <p><i className="fa fa-map-marker-alt me-3 text-primary" /> 24 Market Street, Bengaluru, India</p>
              <p><i className="fa fa-phone-alt me-3 text-primary" /> +91 98765 43210</p>
              <p><i className="fa fa-envelope me-3 text-primary" /> hello@locality.com</p>
            </div>
            <div className="col-lg-6 wow fadeInUp">
              <form>
                <div className="row g-3">
                  <div className="col-12">
                    <input type="text" className="form-control" placeholder="Your Name" />
                  </div>
                  <div className="col-12">
                    <input type="email" className="form-control" placeholder="Your Email" />
                  </div>
                  <div className="col-12">
                    <input type="text" className="form-control" placeholder="Subject" />
                  </div>
                  <div className="col-12">
                    <textarea className="form-control" rows={5} placeholder="Tell us how we can help" />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary rounded-pill py-2 px-4">Send Message</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
