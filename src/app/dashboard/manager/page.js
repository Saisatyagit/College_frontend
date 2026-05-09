"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";
import api from "../../../../services/api";
import Navbar from "../../../../components/Navbar";



const ManagerDashboard = () => {

  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [user, setUser] =
    useState(null);

  const [colleges, setColleges] =
    useState([]);

  // CHECK ROLE
  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    // NO LOGIN
    if (!storedUser) {

      router.push("/login");

      return;

    }

    const parsedUser =
      JSON.parse(storedUser);

    // ONLY MANAGER
   if (
  parsedUser.role !== "manager" &&
  parsedUser.role !== "admin"
) {

  alert("Access Denied");

  router.push("/");

  return;

}

    setUser(parsedUser);

    fetchColleges();

  }, []);

  // FETCH COLLEGES
  const fetchColleges =
    async () => {

      try {

        const { data } =
          await api.get(
            "/colleges"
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

  // DELETE COLLEGE
  const deleteCollege =
    async (id) => {

      try {

        const confirmDelete =
          confirm(
            "Are you sure?"
          );

        if (!confirmDelete)
          return;

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.delete(
            `/colleges/${id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        alert(data.message);

        fetchColleges();

      } catch (error) {

        console.log(error);

        alert(
          error.response?.data
            ?.message
        );

      }

    };

  // LOADING
  if (loading) {

    return (
      <h2 className="text-center mt-5">
        Loading...
      </h2>
    );

  }

  return (
  <>
    <Navbar />

    <div
      className="min-vh-100 position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e1b4b)",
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

          top: "-120px",
          left: "-120px",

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

      <div className="container-fluid py-4 px-4 position-relative">

        {/* TOP HEADER */}
        <div
          className="p-4 mb-5"
          style={{

            borderRadius:
              "28px",

            background:
              "rgba(255,255,255,0.06)",

            backdropFilter:
              "blur(14px)",

            border:
              "1px solid rgba(255,255,255,0.08)",

          }}
        >

          <div className="d-flex justify-content-between align-items-center flex-wrap">

            {/* LEFT */}
            <div>

              <div
                className="d-inline-flex align-items-center px-4 py-2 mb-3"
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

                  Smart College Workspace

                </span>

              </div>

              <h1
                className="fw-bold text-white"
                style={{
                  fontSize: "3rem",
                }}
              >

                College Management Hub

              </h1>

              <p
                className="text-light mb-0"
                style={{
                  opacity: 0.7,
                  fontSize: "1.05rem",
                }}
              >

                Welcome back,
                {" "}
                {user?.name}

              </p>

            </div>

            {/* RIGHT PROFILE */}
            <div
              className="d-flex align-items-center px-4 py-3 mt-4 mt-md-0"
              style={{

                borderRadius:
                  "22px",

                background:
                  "rgba(255,255,255,0.08)",

                backdropFilter:
                  "blur(12px)",

              }}
            >

              <div
                className="d-flex align-items-center justify-content-center me-3"
                style={{

                  width: "60px",
                  height: "60px",

                  borderRadius:
                    "50%",

                  background:
                    "linear-gradient(135deg,#06b6d4,#3b82f6)",

                  color: "white",

                  fontWeight:
                    "bold",

                  fontSize:
                    "24px",

                }}
              >

                {user?.name?.charAt(0)}

              </div>

              <div>

                <h5 className="text-white mb-1">

                  {user?.role}

                </h5>

                <p
                  className="text-light mb-0"
                  style={{
                    opacity: 0.7,
                  }}
                >

                  Active Session

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* STATS */}
        <div className="row mb-5">

          {/* TOTAL */}
          <div className="col-lg-3 col-md-6 mb-4">

            <div
              className="p-4 position-relative overflow-hidden"
              style={{

                borderRadius:
                  "28px",

                background:
                  "linear-gradient(135deg,#3b82f6,#06b6d4)",

                color: "white",

              }}
            >

              <h1 className="mb-3">
                🏫
              </h1>

              <h2 className="fw-bold">

                {colleges.length}

              </h2>

              <p className="mb-0">

                Total Colleges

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

          {/* FEATURED */}
          <div className="col-lg-3 col-md-6 mb-4">

            <div
              className="p-4 position-relative overflow-hidden"
              style={{

                borderRadius:
                  "28px",

                background:
                  "linear-gradient(135deg,#8b5cf6,#7c3aed)",

                color: "white",

              }}
            >

              <h1 className="mb-3">
                🌟
              </h1>

              <h2 className="fw-bold">

                {
                  colleges.filter(
                    (c) =>
                      c.featured
                  ).length
                }

              </h2>

              <p className="mb-0">

                Featured Colleges

              </p>

            </div>

          </div>

          {/* TOP RATED */}
          <div className="col-lg-3 col-md-6 mb-4">

            <div
              className="p-4"
              style={{

                borderRadius:
                  "28px",

                background:
                  "linear-gradient(135deg,#10b981,#059669)",

                color: "white",

              }}
            >

              <h1 className="mb-3">
                ⭐
              </h1>

              <h2 className="fw-bold">

                {
                  Math.max(
                    ...colleges.map(
                      (c) =>
                        c.rating || 0
                    )
                  )
                }

              </h2>

              <p className="mb-0">

                Highest Rating

              </p>

            </div>

          </div>

          {/* ADD */}
          <div className="col-lg-3 col-md-6 mb-4">

            <Link
              href="/dashboard/manager/add-college"
              className="text-decoration-none"
            >

              <div
                className="p-4 h-100 d-flex flex-column justify-content-center align-items-center"
                style={{

                  borderRadius:
                    "28px",

                  background:
                    "linear-gradient(135deg,#f59e0b,#f97316)",

                  color: "white",

                  minHeight:
                    "100%",

                }}
              >

                <h1>
                  ➕
                </h1>

                <h4 className="fw-bold">

                  Add College

                </h4>

              </div>

            </Link>

          </div>

        </div>

        {/* COLLEGE GRID */}
        <div className="row">

          {colleges.map(
            (college) => (

              <div
                className="col-lg-4 mb-4"
                key={college._id}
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
                        college.images?.[0] ||
                        "https://via.placeholder.com/400"
                      }
                      alt={
                        college.name
                      }
                      className="card-img-top"
                      style={{

                        height:
                          "250px",

                        objectFit:
                          "cover",

                      }}
                    />

                    {/* RATING */}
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

                    {/* NAME */}
                    <h3 className="fw-bold mb-3">

                      {college.name}

                    </h3>

                    {/* LOCATION */}
                    <p
                      style={{
                        opacity: 0.8,
                      }}
                    >

                      📍{" "}
                      {college.city},
                      {" "}
                      {college.state}

                    </p>

                    {/* FEES */}
                    <p
                      style={{
                        opacity: 0.8,
                      }}
                    >

                      💰 ₹
                      {
                        college.totalFees
                      }

                    </p>

                    {/* TYPE */}
                    <p
                      style={{
                        opacity: 0.8,
                      }}
                    >

                      🏛️
                      {" "}
                      {
                        college.collegeType
                      }

                    </p>

                    {/* BUTTONS */}
                    <div className="d-flex gap-2 mt-auto">

                      {/* EDIT */}
                      <Link
                        href={`/dashboard/manager/edit-college/${college._id}`}
                        className="btn btn-warning rounded-pill w-100 fw-bold"
                      >

                        ✏️ Edit

                      </Link>

                      {/* DELETE */}
                      <button
                        className="btn btn-danger rounded-pill w-100 fw-bold"
                        onClick={() =>
                          deleteCollege(
                            college._id
                          )
                        }
                      >

                        🗑 Delete

                      </button>

                    </div>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  </>
);
};

export default ManagerDashboard;