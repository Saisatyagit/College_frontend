"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../../../components/Navbar";

import api from "../../../../services/api";

import Link from "next/link";
import { toast } from "react-toastify";

const StudentDashboard = () => {

  const [user, setUser] =
    useState(null);

  const [
    savedColleges,
    setSavedColleges,
  ] = useState([]);

  // LOAD USER
  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {

      setUser(
        JSON.parse(storedUser)
      );

    }

    fetchSavedColleges();

  }, []);

  // FETCH SAVED
  const fetchSavedColleges =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.get(
            "/users/saved",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setSavedColleges(
          data.colleges
        );

      } catch (error) {

        console.log(error);

      }

    };

  // REMOVE SAVED
  const removeSavedCollege =
    async (collegeId) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.delete(
            `/users/save/${collegeId}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        toast.success(data);

        fetchSavedColleges();

      } catch (error) {

        console.log(error);

      }

    };

 return (
  <>
    <Navbar />

    <div
      className="min-vh-100 position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
      }}
    >

      {/* GLOW EFFECTS */}
      <div
        style={{

          width: "400px",
          height: "400px",

          background:
            "#3b82f6",

          filter:
            "blur(150px)",

          position:
            "absolute",

          top: "-100px",
          left: "-100px",

          opacity: 0.25,

        }}
      />

      <div
        style={{

          width: "350px",
          height: "350px",

          background:
            "#8b5cf6",

          filter:
            "blur(150px)",

          position:
            "absolute",

          bottom: "-100px",
          right: "-100px",

          opacity: 0.25,

        }}
      />

      <div className="container py-5 position-relative">

        {/* HERO */}
        <div
          className="p-5 mb-5"
          style={{

            borderRadius:
              "32px",

            background:
              "rgba(255,255,255,0.06)",

            backdropFilter:
              "blur(18px)",

            border:
              "1px solid rgba(255,255,255,0.08)",

          }}
        >

          <div className="row align-items-center">

            {/* LEFT */}
            <div className="col-lg-8">

              <div
                className="d-inline-flex align-items-center px-4 py-2 mb-4"
                style={{

                  borderRadius:
                    "50px",

                  background:
                    "rgba(255,255,255,0.08)",

                }}
              >

                <span className="me-2">
                  🚀
                </span>

                <span className="text-white">

                  Smart Student Workspace

                </span>

              </div>

              <h1
                className="fw-bold text-white mb-3"
                style={{
                  fontSize: "3.5rem",
                }}
              >

                Welcome Back,
                {" "}
                {user?.name} 👋
                

              </h1>
              <div className="row mt-4">

  <div className="col-md-4 mb-3">

    <div
      className="p-3"
      style={{

        borderRadius:
          "20px",

        background:
          "rgba(255,255,255,0.08)",

      }}
    >

      <h6 className="text-info">

        📧 Email

      </h6>

      <p className="text-white mb-0">

        {user?.email}

      </p>

    </div>

  </div>

  <div className="col-md-4 mb-3">

    <div
      className="p-3"
      style={{

        borderRadius:
          "20px",

        background:
          "rgba(255,255,255,0.08)",

      }}
    >

      <h6 className="text-success">

        📱 Phone

      </h6>

      <p className="text-white mb-0">

        {
          user?.phone ||
          "Not Added"
        }

      </p>

    </div>

  </div>

  <div className="col-md-4 mb-3">

    <div
      className="p-3"
      style={{

        borderRadius:
          "20px",

        background:
          "rgba(255,255,255,0.08)",

      }}
    >

      <h6 className="text-warning">

        📍 City

      </h6>

      <p className="text-white mb-0">

        {
          user?.city ||
          "Not Added"
        }

      </p>

    </div>

  </div>

</div>

              <p
                className="text-light"
                style={{
                  opacity: 0.7,
                  fontSize: "1.1rem",
                  lineHeight: "1.8",
                }}
              >

                Discover colleges,
                compare placements,
                save your dream
                institutions and manage
                everything from one
                modern dashboard.

              </p>

            </div>

            {/* RIGHT */}
            <div className="col-lg-4 text-center mt-4 mt-lg-0">

              <div
                className="mx-auto d-flex align-items-center justify-content-center"
                style={{

                  width: "180px",
                  height: "180px",

                  borderRadius:
                    "50%",

                  background:
                    "linear-gradient(135deg,#06b6d4,#3b82f6)",

                  fontSize:
                    "70px",

                  color: "white",

                  boxShadow:
                    "0 20px 50px rgba(59,130,246,0.4)",

                  animation:
                    "float 4s ease-in-out infinite",

                }}
              >

                🎓

              </div>

            </div>

          </div>

        </div>

        {/* STATS */}
        <div className="row mb-5">

          {/* SAVED */}
          <div className="col-lg-4 mb-4">

            <div
              className="p-4 h-100 position-relative overflow-hidden"
              style={{

                borderRadius:
                  "28px",

                background:
                  "linear-gradient(135deg,#3b82f6,#06b6d4)",

                color: "white",

              }}
            >

              <h1 className="mb-3">
                ❤️
              </h1>

              <h2 className="fw-bold">

                {
                  savedColleges.length
                }

              </h2>

              <p className="mb-0">

                Saved Colleges

              </p>

              <div
                style={{

                  width: "120px",
                  height: "120px",

                  borderRadius:
                    "50%",

                  background:
                    "rgba(255,255,255,0.15)",

                  position:
                    "absolute",

                  top: "-40px",
                  right: "-40px",

                }}
              />

            </div>

          </div>

          {/* COMPARE */}
          <div className="col-lg-4 mb-4">

            <div
              className="p-4 h-100"
              style={{

                borderRadius:
                  "28px",

                background:
                  "linear-gradient(135deg,#8b5cf6,#7c3aed)",

                color: "white",

              }}
            >

              <h1 className="mb-3">
                ⚡
              </h1>

              <h2 className="fw-bold">

                Compare

              </h2>

              <p className="mb-4">

                Analyze placements &
                rankings instantly

              </p>

              <a
                href="/compare"
                className="btn btn-light rounded-pill fw-bold"
              >

                Compare Now →

              </a>

            </div>

          </div>

          {/* PROFILE */}
          <div className="col-lg-4 mb-4">

            <div
              className="p-4 h-100"
              style={{

                borderRadius:
                  "28px",

                background:
                  "linear-gradient(135deg,#10b981,#059669)",

                color: "white",

              }}
            >

              <h1 className="mb-3">
                👤
              </h1>

              <h2 className="fw-bold">

                Profile

              </h2>

              <p className="mb-4">

                Manage your student
                account & preferences

              </p>

              <Link
  href="/dashboard/student/profile"
  className="btn btn-light rounded-pill fw-bold"
>

  Edit Profile →

</Link>

            </div>

          </div>

        </div>

        {/* SAVED COLLEGES */}
        <div className="mb-4">

          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">

            <div>

              <h2 className="fw-bold text-white">

                ❤️ Saved Colleges

              </h2>

              <p
                className="text-light mb-0"
                style={{
                  opacity: 0.7,
                }}
              >

                Your personalized
                wishlist collection

              </p>

            </div>

          </div>

          <div className="row">

            {savedColleges.length ===
            0 ? (

              <div className="text-center py-5">

                <h1
                  style={{
                    fontSize: "5rem",
                  }}
                >

                  😔

                </h1>

                <h3 className="text-white">

                  No Saved Colleges

                </h3>

                <p
                  className="text-light"
                  style={{
                    opacity: 0.7,
                  }}
                >

                  Start exploring and
                  save your dream
                  colleges.

                </p>

              </div>

            ) : (

              savedColleges.map(
                (college) => (

                  <div
                    className="col-lg-4 mb-4"
                    key={
                      college._id
                    }
                  >

                    <div
                      className="card border-0 overflow-hidden h-100"
                      style={{

                        borderRadius:
                          "30px",

                        background:
                          "rgba(255,255,255,0.06)",

                        backdropFilter:
                          "blur(14px)",

                        border:
                          "1px solid rgba(255,255,255,0.08)",

                        transition:
                          "0.3s",

                      }}
                    >

                      {/* IMAGE */}
                      <div className="position-relative">

                        <img
                          src={
                            college
                              .images?.[0] ||
                            "https://via.placeholder.com/400"
                          }
                          className="card-img-top"
                          style={{

                            height:
                              "240px",

                            objectFit:
                              "cover",

                          }}
                        />

                        {/* BADGE */}
                        <div
                          className="position-absolute top-0 end-0 px-3 py-2 m-3"
                          style={{

                            borderRadius:
                              "50px",

                            background:
                              "rgba(0,0,0,0.5)",

                            color:
                              "white",

                            backdropFilter:
                              "blur(10px)",

                          }}
                        >

                          ⭐ {
                            college.rating
                          }

                        </div>

                      </div>

                      {/* BODY */}
                      <div className="card-body text-white d-flex flex-column">

                        <h3 className="fw-bold mb-3">

                          {
                            college.name
                          }

                        </h3>

                        <p
                          style={{
                            opacity: 0.8,
                          }}
                        >

                          📍{" "}
                          {
                            college.city
                          }
                          ,{" "}
                          {
                            college.state
                          }

                        </p>

                        <div className="d-flex gap-2 mt-auto">

                          {/* VIEW */}
                          <Link
                            href={`/colleges/${college._id}`}
                            className="btn btn-primary rounded-pill w-100 fw-bold"
                          >

                            View →

                          </Link>

                          {/* REMOVE */}
                          <button
                            className="btn btn-danger rounded-pill w-100 fw-bold"
                            onClick={() =>
                              removeSavedCollege(
                                college._id
                              )
                            }
                          >

                            Remove

                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                )
              )

            )}

          </div>

        </div>

      </div>

      {/* FLOAT ANIMATION */}
      <style jsx>{`

        @keyframes float {

          0% {
            transform:
              translateY(0px);
          }

          50% {
            transform:
              translateY(-15px);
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

export default StudentDashboard;