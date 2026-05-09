"use client";

import { useEffect, useState } from "react";

import api from "../../../services/api";


import CollegeCard from "../../../components/CollegeCard";
import Navbar from "../../../components/Navbar";


const CollegesPage = () => {

  const [colleges, setColleges] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [location, setLocation] = useState("");

  const [sortBy, setSortBy] = useState("");

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchColleges();
  }, [page]);

  // FETCH COLLEGES
  const fetchColleges = async () => {
    try {

      setLoading(true);

      const { data } = await api.get(
        `/colleges?page=${page}&limit=6`
      );

      setColleges(data.colleges);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);

    }
  };

  // SEARCH + FILTER
  const handleSearch = async () => {
    try {

      setLoading(true);

      const { data } = await api.get(
        `/colleges/search?keyword=${keyword}&location=${location}&sortBy=${sortBy}`
      );

      setColleges(data.colleges);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);

    }
  };

 return (
  <>
    <Navbar />

    <div
      className="min-vh-100 position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",
      }}
    >

      {/* BACKGROUND GLOWS */}
      <div
        style={{

          width: "450px",
          height: "450px",

          background:
            "#06b6d4",

          filter:
            "blur(160px)",

          position:
            "absolute",

          top: "-120px",
          left: "-120px",

          opacity: 0.25,

        }}
      />

      <div
        style={{

          width: "400px",
          height: "400px",

          background:
            "#8b5cf6",

          filter:
            "blur(160px)",

          position:
            "absolute",

          bottom: "-120px",
          right: "-120px",

          opacity: 0.25,

        }}
      />

      {/* FLOATING ICONS */}
      <div className="floating-icon icon1">
        🎓
      </div>

      <div className="floating-icon icon2">
        📚
      </div>

      <div className="floating-icon icon3">
        🏫
      </div>

      <div className="floating-icon icon4">
        ⭐
      </div>

      <div className="container py-5 position-relative">

        {/* HERO */}
        <div className="text-center mb-5">

          <div
            className="d-inline-flex align-items-center px-4 py-2 mb-4"
            style={{

              borderRadius:
                "50px",

              background:
                "rgba(255,255,255,0.08)",

              color: "white",

              backdropFilter:
                "blur(12px)",

            }}
          >

            🚀 Smart College Discovery

          </div>

          <h1
            className="fw-bold text-white mb-3"
            style={{
              fontSize: "4rem",
            }}
          >

            Explore Top Colleges

          </h1>

          <p
            className="text-light"
            style={{
              opacity: 0.75,
              fontSize: "1.1rem",
            }}
          >

            Compare rankings,
            placements, reviews &
            courses in one modern
            platform.

          </p>

        </div>

        <div className="row">

          {/* SIDEBAR */}
          <div className="col-lg-3 mb-4">

            <div
              className="p-4 position-sticky"
              style={{

                top: "100px",

                borderRadius:
                  "28px",

                background:
                  "rgba(255,255,255,0.06)",

                backdropFilter:
                  "blur(18px)",

                border:
                  "1px solid rgba(255,255,255,0.08)",

              }}
            >

              <h3 className="text-white mb-4">

                ⚡ Filters

              </h3>

              {/* LOCATION */}
              <div className="mb-4">

                <label className="form-label text-light">

                  📍 Location

                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter city"
                  value={location}
                  onChange={(e) =>
                    setLocation(
                      e.target.value
                    )
                  }
                  style={{

                    height:
                      "55px",

                    borderRadius:
                      "14px",

                    border:
                      "none",

                    background:
                      "rgba(255,255,255,0.08)",

                    color:
                      "white",

                  }}
                />

              </div>

              {/* SORT */}
              <div className="mb-4">

                <label className="form-label text-light">

                  ⭐ Sort By

                </label>

                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value
                    )
                  }
                  style={{

                    height:
                      "55px",

                    borderRadius:
                      "14px",

                    border:
                      "none",

                    background:
                      "rgba(255,255,255,0.08)",

                    color:
                      "white",

                  }}
                >

                  <option value="">
                    Select
                  </option>

                  <option value="rating">
                    Highest Rating
                  </option>

                  <option value="fees_low">
                    Low Fees
                  </option>

                  <option value="fees_high">
                    High Fees
                  </option>

                </select>

              </div>

              {/* BUTTON */}
              <button
                className="btn w-100 fw-bold text-white"
                onClick={
                  handleSearch
                }
                style={{

                  height:
                    "55px",

                  borderRadius:
                    "16px",

                  background:
                    "linear-gradient(90deg,#06b6d4,#3b82f6)",

                  border:
                    "none",

                  boxShadow:
                    "0 10px 30px rgba(59,130,246,0.4)",

                }}
              >

                Apply Filters 🚀

              </button>

            </div>

          </div>

          {/* MAIN */}
          <div className="col-lg-9">

            {/* SEARCH BAR */}
            <div
              className="p-4 mb-5"
              style={{

                borderRadius:
                  "28px",

                background:
                  "rgba(255,255,255,0.06)",

                backdropFilter:
                  "blur(16px)",

                border:
                  "1px solid rgba(255,255,255,0.08)",

              }}
            >

              <div className="row">

                <div className="col-md-10 mb-3 mb-md-0">

                  <input
                    type="text"
                    className="form-control"
                    placeholder="🔍 Search colleges..."
                    value={keyword}
                    onChange={(e) =>
                      setKeyword(
                        e.target.value
                      )
                    }
                    style={{

                      height:
                        "60px",

                      borderRadius:
                        "16px",

                      border:
                        "none",

                      background:
                        "rgba(255,255,255,0.08)",

                      color:
                        "white",

                      fontSize:
                        "1.05rem",

                    }}
                  />

                </div>

                <div className="col-md-2 d-grid">

                  <button
                    className="btn fw-bold text-white"
                    onClick={
                      handleSearch
                    }
                    style={{

                      borderRadius:
                        "16px",

                      background:
                        "linear-gradient(90deg,#8b5cf6,#7c3aed)",

                      border:
                        "none",

                      boxShadow:
                        "0 10px 30px rgba(139,92,246,0.4)",

                    }}
                  >

                    Search

                  </button>

                </div>

              </div>

            </div>

            {/* LOADING */}
            {loading && (

              <div className="text-center py-5">

                <div
                  className="spinner-border text-info"
                  style={{
                    width: "4rem",
                    height: "4rem",
                  }}
                />

              </div>

            )}

            {/* COLLEGES */}
            <div className="row">

              {colleges.map(
                (college) => (

                  <CollegeCard
                    key={
                      college._id
                    }
                    college={
                      college
                    }
                  />

                )
              )}

            </div>

            {/* PAGINATION */}
            <div className="d-flex justify-content-center align-items-center mt-5">

              <button
                className="btn btn-outline-light rounded-pill px-4 me-3"
                disabled={page === 1}
                onClick={() =>
                  setPage(
                    page - 1
                  )
                }
              >

                ← Previous

              </button>

              <div
                className="px-4 py-2 text-white fw-bold"
                style={{

                  borderRadius:
                    "50px",

                  background:
                    "rgba(255,255,255,0.08)",

                }}
              >

                Page {page}

              </div>

              <button
                className="btn btn-outline-light rounded-pill px-4 ms-3"
                onClick={() =>
                  setPage(
                    page + 1
                  )
                }
              >

                Next →

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* ANIMATIONS */}
      <style jsx>{`

        .floating-icon {

          position: absolute;

          font-size: 40px;

          opacity: 0.15;

          animation:
            floatIcon 6s ease-in-out infinite;

        }

        .icon1 {

          top: 15%;
          left: 5%;

        }

        .icon2 {

          top: 30%;
          right: 8%;

          animation-delay:
            2s;

        }

        .icon3 {

          bottom: 20%;
          left: 10%;

          animation-delay:
            4s;

        }

        .icon4 {

          bottom: 10%;
          right: 15%;

          animation-delay:
            1s;

        }

        @keyframes floatIcon {

          0% {
            transform:
              translateY(0px);
          }

          50% {
            transform:
              translateY(-25px);
          }

          100% {
            transform:
              translateY(0px);
          }

        }

      `}</style>

    </div>
  </>
);
};

export default CollegesPage;