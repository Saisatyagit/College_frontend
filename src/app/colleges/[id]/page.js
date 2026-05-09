"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "next/navigation";

import {
  motion,
} from "framer-motion";

import {
  MapPin,
  Star,
  IndianRupee,
  Briefcase,
  Award,
  BookOpen,
  Building2,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import Navbar from "../../../../components/Navbar";

import api from "../../../../services/api";

const SingleCollegePage = () => {

  const params =
    useParams();

  const [college, setCollege] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [reviewData, setReviewData] =
    useState({

      userName: "",
      rating: "",
      comment: "",

    });

  // FETCH COLLEGE
  useEffect(() => {

    fetchCollege();

  }, []);

  const fetchCollege =
    async () => {

      try {

        const { data } =
          await api.get(
            `/colleges/${params.id}`
          );

        setCollege(
          data.college
        );

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);

      }

    };

  // SUBMIT REVIEW
  const handleReview =
    async (e) => {

      e.preventDefault();

      try {

        await api.post(
          "/reviews",
          {

            userName:
              reviewData.userName,

            rating:
              reviewData.rating,

            comment:
              reviewData.comment,

            college:
              college._id,

          }
        );

        fetchCollege();

        setReviewData({

          userName: "",
          rating: "",
          comment: "",

        });

      } catch (error) {

        console.log(error);

      }

    };

  // LOADING
  if (loading) {

    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{

          height:
            "100vh",

          background:
            "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",

        }}
      >

        <div
          className="spinner-border text-info"
          style={{
            width: "4rem",
            height: "4rem",
          }}
        />

      </div>
    );

  }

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

            width: "500px",
            height: "500px",

            background:
              "#06b6d4",

            filter:
              "blur(180px)",

            position:
              "absolute",

            top: "-150px",
            left: "-150px",

            opacity: 0.2,

          }}
        />

        <div
          style={{

            width: "450px",
            height: "450px",

            background:
              "#8b5cf6",

            filter:
              "blur(180px)",

            position:
              "absolute",

            bottom: "-150px",
            right: "-150px",

            opacity: 0.2,

          }}
        />

        {/* FLOATING ICONS */}
        <div className="floating-icon icon1">
          🎓
        </div>

        <div className="floating-icon icon2">
          ⭐
        </div>

        <div className="floating-icon icon3">
          🏫
        </div>

        <div className="floating-icon icon4">
          📚
        </div>

        <div className="container py-5 position-relative">

          {/* HERO SECTION */}
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="p-4 p-lg-5 mb-5"
            style={{

              borderRadius:
                "35px",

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
              <div className="col-lg-6">

                <div
                  className="d-inline-flex align-items-center px-4 py-2 mb-4"
                  style={{

                    borderRadius:
                      "50px",

                    background:
                      "rgba(255,255,255,0.08)",

                    color: "white",

                  }}
                >

                  <Sparkles
                    size={18}
                    className="me-2"
                  />

                  Premium College

                </div>

                <h1
                  className="fw-bold text-white mb-4"
                  style={{
                    fontSize: "4rem",
                  }}
                >

                  {college.name}

                </h1>

                <div className="d-flex align-items-center text-light mb-3">

                  <MapPin
                    className="me-2 text-info"
                    size={20}
                  />

                  {college.city},
                  {" "}
                  {college.state}

                </div>

                <div className="d-flex align-items-center text-light mb-3">

                  <Star
                    className="me-2 text-warning"
                    size={20}
                  />

                  {college.rating}
                  {" "}
                  Rating

                </div>

                <div className="d-flex align-items-center text-light mb-4">

                  <IndianRupee
                    className="me-2 text-success"
                    size={20}
                  />

                  ₹
                  {
                    college.totalFees
                  }

                </div>

                <p
                  className="text-light"
                  style={{
                    opacity: 0.8,
                    lineHeight: "1.9",
                  }}
                >

                  {
                    college.description
                  }

                </p>

              </div>

              {/* RIGHT IMAGE */}
              <div className="col-lg-6 mt-5 mt-lg-0">

                <motion.img
                  whileHover={{
                    scale: 1.04,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  src={
                    college.images?.[0]
                  }
                  alt={college.name}
                  className="img-fluid"
                  style={{

                    height:
                      "500px",

                    width:
                      "100%",

                    objectFit:
                      "cover",

                    borderRadius:
                      "32px",

                    boxShadow:
                      "0 20px 60px rgba(0,0,0,0.5)",

                    animation:
                      "floatImage 5s ease-in-out infinite",

                  }}
                />

              </div>

            </div>

          </motion.div>

          {/* INFO CARDS */}
          <div className="row mb-5">

            {[
              {
                icon:
                  <Building2 size={38} />,
                title:
                  "College Type",
                value:
                  college.collegeType,
                color:
                  "#06b6d4",
              },

              {
                icon:
                  <Award size={38} />,
                title:
                  "Established",
                value:
                  college.establishedYear,
                color:
                  "#8b5cf6",
              },

              {
                icon:
                  <GraduationCap size={38} />,
                title:
                  "Ranking",
                value:
                  `#${college.ranking}`,
                color:
                  "#ec4899",
              },

            ].map((item, index) => (

              <div
                className="col-lg-4 mb-4"
                key={index}
              >

                <motion.div
                  whileHover={{
                    y: -10,
                  }}
                  className="p-4 text-center h-100"
                  style={{

                    borderRadius:
                      "30px",

                    background:
                      "rgba(255,255,255,0.06)",

                    backdropFilter:
                      "blur(16px)",

                    border:
                      "1px solid rgba(255,255,255,0.08)",

                  }}
                >

                  <div
                    className="mb-3"
                    style={{
                      color:
                        item.color,
                    }}
                  >

                    {
                      item.icon
                    }

                  </div>

                  <h5 className="text-light">

                    {
                      item.title
                    }

                  </h5>

                  <h2 className="text-white fw-bold">

                    {
                      item.value
                    }

                  </h2>

                </motion.div>

              </div>

            ))}

          </div>

          {/* COURSES */}
          <div className="mb-5">

            <h2 className="text-white fw-bold mb-4">

              📚 Courses Offered

            </h2>

            <div className="row">

              {college.courses?.map(
                (course) => (

                  <div
                    className="col-lg-4 mb-4"
                    key={course._id}
                  >

                    <motion.div
                      whileHover={{
                        y: -10,
                        scale: 1.02,
                      }}
                      className="p-4 h-100"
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

                      <BookOpen
                        className="text-info mb-3"
                        size={38}
                      />

                      <h4 className="text-white fw-bold">

                        {
                          course.courseName
                        }

                      </h4>

                      <p className="text-light">

                        ⏳ {
                          course.duration
                        }

                      </p>

                      <p className="text-light">

                        💰 ₹ {
                          course.fees
                        }

                      </p>

                    </motion.div>

                  </div>

                )
              )}

            </div>

          </div>

          {/* PLACEMENTS */}
          <div className="mb-5">

            <h2 className="text-white fw-bold mb-4">

              🚀 Placement Statistics

            </h2>

            <div className="row">

              {[
                {
                  title:
                    "Highest Package",
                  value:
                    college.placements
                      ?.highestPackage,
                },

                {
                  title:
                    "Average Package",
                  value:
                    college.placements
                      ?.averagePackage,
                },

                {
                  title:
                    "Placement %",
                  value:
                    college.placements
                      ?.placementPercentage,
                },

                {
                  title:
                    "Internship %",
                  value:
                    college.placements
                      ?.internshipPercentage,
                },

              ].map((item, index) => (

                <div
                  className="col-lg-3 mb-4"
                  key={index}
                >

                  <motion.div
                    whileHover={{
                      scale: 1.05,
                    }}
                    className="p-4 text-center h-100"
                    style={{

                      borderRadius:
                        "28px",

                      background:
                        "linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))",

                      backdropFilter:
                        "blur(16px)",

                      border:
                        "1px solid rgba(255,255,255,0.08)",

                    }}
                  >

                    <Briefcase
                      className="text-success mb-3"
                      size={38}
                    />

                    <h2 className="text-white fw-bold">

                      {
                        item.value
                      }

                    </h2>

                    <p className="text-light mb-0">

                      {
                        item.title
                      }

                    </p>

                  </motion.div>

                </div>

              ))}

            </div>

          </div>

          {/* REVIEWS */}
          <div className="mb-5">

            <h2 className="text-white fw-bold mb-4">

              🌟 Student Reviews

            </h2>

            <div className="row">

              {/* FORM */}
              <div className="col-lg-5 mb-4">

                <motion.div
                  whileHover={{
                    y: -5,
                  }}
                  className="p-4"
                  style={{

                    borderRadius:
                      "30px",

                    background:
                      "rgba(255,255,255,0.06)",

                    backdropFilter:
                      "blur(16px)",

                    border:
                      "1px solid rgba(255,255,255,0.08)",

                  }}
                >

                  <h3 className="text-white mb-4">

                    ✍️ Add Review

                  </h3>

                  <form
                    onSubmit={
                      handleReview
                    }
                  >

                    <div className="mb-3">

                      <input
                        type="text"
                        placeholder="Your Name"
                        className="form-control"
                        value={
                          reviewData.userName
                        }
                        onChange={(e) =>
                          setReviewData({

                            ...reviewData,

                            userName:
                              e.target.value,

                          })
                        }
                      />

                    </div>

                    <div className="mb-3">

                      <input
                        type="number"
                        min="1"
                        max="5"
                        placeholder="Rating"
                        className="form-control"
                        value={
                          reviewData.rating
                        }
                        onChange={(e) =>
                          setReviewData({

                            ...reviewData,

                            rating:
                              e.target.value,

                          })
                        }
                      />

                    </div>

                    <div className="mb-4">

                      <textarea
                        rows="5"
                        placeholder="Write your review..."
                        className="form-control"
                        value={
                          reviewData.comment
                        }
                        onChange={(e) =>
                          setReviewData({

                            ...reviewData,

                            comment:
                              e.target.value,

                          })
                        }
                      />

                    </div>

                    <button
                      type="submit"
                      className="btn w-100 fw-bold text-white"
                      style={{

                        height:
                          "55px",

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

                      Submit Review 🚀

                    </button>

                  </form>

                </motion.div>

              </div>

              {/* REVIEW LIST */}
              <div className="col-lg-7">

                <div className="row">

                  {college.reviews?.length > 0 ? (

                    college.reviews.map(
                      (review) => (

                        <div
                          className="col-md-6 mb-4"
                          key={review._id}
                        >

                          <motion.div
                            whileHover={{
                              y: -8,
                              scale: 1.02,
                            }}
                            className="p-4 h-100"
                            style={{

                              borderRadius:
                                "28px",

                              background:
                                "linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))",

                              backdropFilter:
                                "blur(16px)",

                              border:
                                "1px solid rgba(255,255,255,0.08)",

                            }}
                          >

                            <div className="d-flex align-items-center mb-3">

                              <div
                                className="d-flex align-items-center justify-content-center"
                                style={{

                                  width: "55px",
                                  height: "55px",

                                  borderRadius:
                                    "50%",

                                  background:
                                    "linear-gradient(135deg,#06b6d4,#3b82f6)",

                                  color:
                                    "white",

                                  fontWeight:
                                    "bold",

                                  fontSize:
                                    "20px",

                                }}
                              >

                                {
                                  review.userName?.charAt(
                                    0
                                  )
                                }

                              </div>

                              <div className="ms-3">

                                <h5 className="text-white mb-0">

                                  {
                                    review.userName
                                  }

                                </h5>

                                <small className="text-warning">

                                  ⭐ {
                                    review.rating
                                  } / 5

                                </small>

                              </div>

                            </div>

                            <p
                              className="text-light mb-0"
                              style={{
                                opacity: 0.8,
                                lineHeight:
                                  "1.8",
                              }}
                            >

                              {
                                review.comment
                              }

                            </p>

                          </motion.div>

                        </div>

                      )
                    )

                  ) : (

                    <div className="text-center py-5">

                      <h4 className="text-light">

                        No Reviews Yet 😔

                      </h4>

                    </div>

                  )}

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ANIMATIONS */}
        <style jsx>{`

          .floating-icon {

            position: absolute;

            font-size: 45px;

            opacity: 0.15;

            animation:
              floatIcon 6s ease-in-out infinite;

          }

          .icon1 {

            top: 15%;
            left: 5%;

          }

          .icon2 {

            top: 20%;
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

          @keyframes floatImage {

            0% {
              transform:
                translateY(0px);
            }

            50% {
              transform:
                translateY(-12px);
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

export default SingleCollegePage;