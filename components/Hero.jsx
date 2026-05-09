const Hero = () => {
  return (
    <div
      className="py-5 text-white"
      style={{
        background:
          "linear-gradient(135deg, #0d6efd, #003566)",
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">

        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6">

            <span className="badge bg-warning text-dark mb-3 px-3 py-2">
              #1 College Discovery Platform
            </span>

            <h1
              className="fw-bold mb-4"
              style={{
                fontSize: "3.5rem",
                lineHeight: "1.2",
              }}
            >
              Find Your <br />
              Dream College
            </h1>

            <p
              className="lead mb-4"
              style={{
                color: "#dbeafe",
              }}
            >
              Compare colleges, placements,
              fees, rankings and reviews
              to make the best career decision.
            </p>

            {/* SEARCH BAR */}
            <div className="bg-white p-3 rounded shadow-lg">

              <div className="row g-2">

                <div className="col-md-9">

                  <input
                    type="text"
                    className="form-control form-control-lg border-0"
                    placeholder="Search colleges, courses..."
                  />

                </div>

                <div className="col-md-3 d-grid">

                  <button className="btn btn-primary btn-lg">
                    Search
                  </button>

                </div>

              </div>

            </div>

            {/* STATS */}
            <div className="row mt-5">

              <div className="col-4">

                <h3 className="fw-bold">
                  10K+
                </h3>

                <p className="text-light">
                  Colleges
                </p>

              </div>

              <div className="col-4">

                <h3 className="fw-bold">
                  500K+
                </h3>

                <p className="text-light">
                  Students
                </p>

              </div>

              <div className="col-4">

                <h3 className="fw-bold">
                  95%
                </h3>

                <p className="text-light">
                  Placements
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">

            <img
             src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg"
              alt="College"
              className="img-fluid rounded-4 shadow-lg"
              style={{
                maxHeight: "500px",
                objectFit: "cover",
              }}
            />

          </div>

        </div>

      </div>
    </div>
  );
};

export default Hero;