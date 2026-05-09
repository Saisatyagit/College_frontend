"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar from "../../../components/Navbar";

import api from "../../../services/api";

const ComparePage = () => {

  const [allColleges, setAllColleges] =
    useState([]);

  const [colleges, setColleges] =
    useState([]);

  const [id1, setId1] =
    useState("");

  const [id2, setId2] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // FETCH ALL COLLEGES
  useEffect(() => {

    fetchAllColleges();

  }, []);

  const fetchAllColleges =
    async () => {

      try {

        const { data } =
          await api.get(
            "/colleges"
          );

        setAllColleges(
          data.colleges
        );

      } catch (error) {

        console.log(error);

      }

    };

  // COMPARE
  const compareColleges =
    async () => {

      if (!id1 || !id2) {

        alert(
          "Please select both colleges"
        );

        return;

      }

      try {

        setLoading(true);

        const { data } =
          await api.get(

            `/colleges/compare?id1=${id1}&id2=${id2}`

          );

        setColleges(
          data.colleges
        );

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

        {/* GLOW EFFECTS */}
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
        <div className="compare-icon icon1">
          ⚡
        </div>

        <div className="compare-icon icon2">
          🎓
        </div>

        <div className="compare-icon icon3">
          🏫
        </div>

        <div className="compare-icon icon4">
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

                backdropFilter:
                  "blur(12px)",

                color: "white",

              }}
            >

              ⚔️ Smart College Comparison

            </div>

            <h1
              className="fw-bold text-white mb-3"
              style={{
                fontSize: "4rem",
              }}
            >

              Compare Colleges

            </h1>

            <p
              className="text-light"
              style={{
                opacity: 0.75,
                fontSize: "1.1rem",
              }}
            >

              Compare placements,
              fees, facilities and
              rankings instantly.

            </p>

          </div>

          {/* SELECT AREA */}
          <div
            className="p-4 mb-5"
            style={{

              borderRadius:
                "32px",

              background:
                "rgba(255,255,255,0.06)",

              backdropFilter:
                "blur(16px)",

              border:
                "1px solid rgba(255,255,255,0.08)",

            }}
          >

            <div className="row justify-content-center align-items-center">

              {/* COLLEGE 1 */}
              <div className="col-lg-4 mb-3">

                <label className="form-label text-light">

                  🎓 Select College 1

                </label>

                <select
                  className="form-select"
                  value={id1}
                  onChange={(e) =>
                    setId1(
                      e.target.value
                    )
                  }
                  style={{

                    height:
                      "60px",

                    borderRadius:
                      "18px",

                    border:
                      "1px solid rgba(255,255,255,0.1)",

                    background:
                      "rgba(255,255,255,0.08)",

                    color:
                      "white",

                    backdropFilter:
                      "blur(12px)",

                  }}
                >

                  <option
                    value=""
                    style={{
                      color: "black",
                    }}
                  >

                    Select College

                  </option>

                  {allColleges.map(
                    (college) => (

                      <option
                        key={
                          college._id
                        }
                        value={
                          college._id
                        }
                        style={{

                          color:
                            "black",

                          background:
                            "white",

                        }}
                      >

                        {
                          college.name
                        }

                      </option>

                    )
                  )}

                </select>

              </div>

              {/* VS */}
              <div className="col-lg-1 text-center mb-3">

                <div
                  className="mx-auto d-flex align-items-center justify-content-center"
                  style={{

                    width: "70px",
                    height: "70px",

                    borderRadius:
                      "50%",

                    background:
                      "linear-gradient(135deg,#ec4899,#7c3aed)",

                    color: "white",

                    fontWeight:
                      "bold",

                    fontSize:
                      "22px",

                    boxShadow:
                      "0 10px 40px rgba(236,72,153,0.4)",

                  }}
                >

                  VS

                </div>

              </div>

              {/* COLLEGE 2 */}
              <div className="col-lg-4 mb-3">

                <label className="form-label text-light">

                  🏫 Select College 2

                </label>

                <select
                  className="form-select"
                  value={id2}
                  onChange={(e) =>
                    setId2(
                      e.target.value
                    )
                  }
                  style={{

                    height:
                      "60px",

                    borderRadius:
                      "18px",

                    border:
                      "1px solid rgba(255,255,255,0.1)",

                    background:
                      "rgba(255,255,255,0.08)",

                    color:
                      "white",

                    backdropFilter:
                      "blur(12px)",

                  }}
                >

                  <option
                    value=""
                    style={{
                      color: "black",
                    }}
                  >

                    Select College

                  </option>

                  {allColleges.map(
                    (college) => (

                      <option
                        key={
                          college._id
                        }
                        value={
                          college._id
                        }
                        style={{

                          color:
                            "black",

                          background:
                            "white",

                        }}
                      >

                        {
                          college.name
                        }

                      </option>

                    )
                  )}

                </select>

              </div>

              {/* BUTTON */}
              <div className="col-lg-2 d-grid mb-3">

                <button
                  className="btn fw-bold text-white"
                  onClick={
                    compareColleges
                  }
                  style={{

                    height:
                      "60px",

                    borderRadius:
                      "18px",

                    background:
                      "linear-gradient(90deg,#06b6d4,#3b82f6)",

                    border:
                      "none",

                    boxShadow:
                      "0 10px 30px rgba(59,130,246,0.4)",

                  }}
                >

                  Compare 🚀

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

          {/* BATTLE HEADER */}
          {colleges.length > 1 && (

            <div className="text-center mb-5">

              <div className="row align-items-center">

                {/* COLLEGE 1 */}
                <div className="col-lg-5 mb-4">

                  <div
                    className="p-4"
                    style={{

                      borderRadius:
                        "30px",

                      background:
                        "linear-gradient(135deg,#06b6d4,#3b82f6)",

                      color: "white",

                      boxShadow:
                        "0 20px 50px rgba(59,130,246,0.4)",

                    }}
                  >

                    <img
                      src={
                        colleges[0]
                          ?.images?.[0]
                      }
                      alt=""
                      style={{

                        width: "100%",
                        height: "260px",

                        objectFit:
                          "cover",

                        borderRadius:
                          "24px",

                        marginBottom:
                          "20px",

                      }}
                    />

                    <h2 className="fw-bold">

                      {
                        colleges[0]
                          ?.name
                      }

                    </h2>

                    <h4>

                      ⭐ {
                        colleges[0]
                          ?.rating
                      }

                    </h4>

                  </div>

                </div>

                {/* VS */}
                <div className="col-lg-2 mb-4">

                  <div
                    className="mx-auto d-flex align-items-center justify-content-center"
                    style={{

                      width: "130px",
                      height: "130px",

                      borderRadius:
                        "50%",

                      background:
                        "linear-gradient(135deg,#ec4899,#7c3aed)",

                      color: "white",

                      fontSize:
                        "38px",

                      fontWeight:
                        "bold",

                      boxShadow:
                        "0 20px 50px rgba(236,72,153,0.4)",

                      animation:
                        "pulseVS 2s infinite",

                    }}
                  >

                    VS

                  </div>

                </div>

                {/* COLLEGE 2 */}
                <div className="col-lg-5 mb-4">

                  <div
                    className="p-4"
                    style={{

                      borderRadius:
                        "30px",

                      background:
                        "linear-gradient(135deg,#7f00ff,#e100ff)",

                      color: "white",

                      boxShadow:
                        "0 20px 50px rgba(127,0,255,0.4)",

                    }}
                  >

                    <img
                      src={
                        colleges[1]
                          ?.images?.[0]
                      }
                      alt=""
                      style={{

                        width: "100%",
                        height: "260px",

                        objectFit:
                          "cover",

                        borderRadius:
                          "24px",

                        marginBottom:
                          "20px",

                      }}
                    />

                    <h2 className="fw-bold">

                      {
                        colleges[1]
                          ?.name
                      }

                    </h2>

                    <h4>

                      ⭐ {
                        colleges[1]
                          ?.rating
                      }

                    </h4>

                  </div>

                </div>

              </div>

            </div>

          )}

        </div>

        {/* ANIMATIONS */}
        <style jsx>{`

          .compare-icon {

            position: absolute;

            font-size: 45px;

            opacity: 0.15;

            animation:
              floatCompare 6s ease-in-out infinite;

          }

          .icon1 {

            top: 15%;
            left: 5%;

          }

          .icon2 {

            top: 25%;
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

          @keyframes floatCompare {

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

          @keyframes pulseVS {

            0% {
              transform:
                scale(1);
            }

            50% {
              transform:
                scale(1.08);
            }

            100% {
              transform:
                scale(1);
            }

          }

        `}</style>
        {/* COMPARE TABLE */}
{colleges.length > 1 && (

  <div
    className="table-responsive p-4 mt-5"
    style={{

      borderRadius:
        "32px",

      background:
        "rgba(255,255,255,0.06)",

      backdropFilter:
        "blur(16px)",

      border:
        "1px solid rgba(255,255,255,0.08)",

    }}
  >

    <table
      className="table align-middle"
      style={{
        color: "white",
      }}
    >

      <tbody>

        {/* LOCATION */}
        <tr>

          <td
            className="fw-bold text-info"
            style={{
              minWidth: "220px",
            }}
          >

            📍 Location

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
                className="text-center"
              >

                <div
                  className="p-3"
                  style={{

                    borderRadius:
                      "18px",

                    background:
                      "rgba(255,255,255,0.05)",

                  }}
                >

                  {college.city},
                  {" "}
                  {college.state}

                </div>

              </td>

            )
          )}

        </tr>

        {/* RATING */}
        <tr>

          <td className="fw-bold text-warning">

            ⭐ Rating

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
                className="text-center"
              >

                <div
                  className="p-3"
                  style={{

                    borderRadius:
                      "18px",

                    background:
                      "rgba(255,255,255,0.05)",

                  }}
                >

                  ⭐ {
                    college.rating
                  }

                </div>

              </td>

            )
          )}

        </tr>

        {/* FEES */}
        <tr>

          <td className="fw-bold text-success">

            💰 Fees

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
                className="text-center"
              >

                <div
                  className="p-3"
                  style={{

                    borderRadius:
                      "18px",

                    background:
                      "rgba(255,255,255,0.05)",

                  }}
                >

                  ₹ {
                    college.totalFees
                  }

                </div>

              </td>

            )
          )}

        </tr>

        {/* TYPE */}
        <tr>

          <td className="fw-bold text-primary">

            🏛️ Type

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
                className="text-center"
              >

                <div
                  className="p-3"
                  style={{

                    borderRadius:
                      "18px",

                    background:
                      "rgba(255,255,255,0.05)",

                  }}
                >

                  {
                    college.collegeType
                  }

                </div>

              </td>

            )
          )}

        </tr>

        {/* PLACEMENT */}
        <tr>

          <td className="fw-bold text-danger">

            🚀 Highest Package

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
                className="text-center"
              >

                <div
                  className="p-3"
                  style={{

                    borderRadius:
                      "18px",

                    background:
                      "rgba(255,255,255,0.05)",

                  }}
                >

                  ₹ {
                    college
                      .placements
                      ?.highestPackage ||
                    "N/A"
                  }

                </div>

              </td>

            )
          )}

        </tr>

        {/* PLACEMENT % */}
        <tr>

          <td className="fw-bold text-info">

            📈 Placement %

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
                className="text-center"
              >

                <div
                  className="p-3"
                  style={{

                    borderRadius:
                      "18px",

                    background:
                      "rgba(255,255,255,0.05)",

                  }}
                >

                  {
                    college
                      .placements
                      ?.placementPercentage
                  }%

                </div>

              </td>

            )
          )}

        </tr>

        {/* COURSES */}
        <tr>

          <td className="fw-bold text-warning">

            📚 Courses

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
              >

                {college.courses?.map(
                  (course) => (

                    <div
                      key={
                        course._id
                      }
                      className="mb-2 p-2"
                      style={{

                        borderRadius:
                          "14px",

                        background:
                          "rgba(255,255,255,0.05)",

                      }}
                    >

                      • {
                        course.courseName
                      }

                    </div>

                  )
                )}

              </td>

            )
          )}

        </tr>

        {/* FACILITIES */}
        <tr>

          <td className="fw-bold text-success">

            🏢 Facilities

          </td>

          {colleges.map(
            (college) => (

              <td
                key={college._id}
              >

                {college.facilities?.map(
                  (
                    facility,
                    index
                  ) => (

                    <div
                      key={index}
                      className="mb-2 p-2"
                      style={{

                        borderRadius:
                          "14px",

                        background:
                          "rgba(255,255,255,0.05)",

                      }}
                    >

                      • {
                        facility
                      }

                    </div>

                  )
                )}

              </td>

            )
          )}

        </tr>

      </tbody>

    </table>

  </div>

)}

      </div>
    </>
  );

};

export default ComparePage;