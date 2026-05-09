"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import Navbar from "../../../../components/Navbar";

import api from "../../../../services/api";

const AdminDashboard = () => {

  const router =
    useRouter();

  const [users, setUsers] =
    useState([]);

  const [colleges, setColleges] =
    useState([]);

  const [stats, setStats] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // CHECK ADMIN
  useEffect(() => {

    const storedUser =
      localStorage.getItem(
        "user"
      );

    if (!storedUser) {

      router.push("/login");

      return;

    }

    const parsedUser =
      JSON.parse(
        storedUser
      );

    // ONLY ADMIN
    if (
      parsedUser.role !==
      "admin"
    ) {

      alert(
        "Access Denied"
      );

      router.push("/");

      return;

    }

    fetchUsers();

    fetchColleges();

    fetchStats();

  }, []);

  // FETCH USERS
  const fetchUsers =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.get(
            "/admin/users",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setUsers(
          data.users
        );

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);

      }

    };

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

      } catch (error) {

        console.log(error);

      }

    };

  // FETCH STATS
  const fetchStats =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.get(
            "/stats/admin",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setStats(
          data.stats
        );

      } catch (error) {

        console.log(error);

      }

    };

  // DELETE USER
  const deleteUser =
    async (id) => {

      try {

        const confirmDelete =
          confirm(
            "Delete user?"
          );

        if (
          !confirmDelete
        )
          return;

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.delete(
            `/admin/users/${id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        alert(
          data.message
        );

        fetchUsers();

        fetchStats();

      } catch (error) {

        console.log(error);

      }

    };

  // UPDATE ROLE
  const updateRole =
    async (
      id,
      role
    ) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.put(
            `/admin/users/role/${id}`,
            { role },
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        alert(
          data.message
        );

        fetchUsers();

        fetchStats();

      } catch (error) {

        console.log(error);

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
      className="min-vh-100"
      style={{
        background:
          "linear-gradient(135deg,#020617,#0f172a,#111827)",
      }}
    >

      {/* TOP BAR */}
      <div
        className="container-fluid py-4 px-4"
        style={{
          borderBottom:
            "1px solid rgba(255,255,255,0.08)",
          backdropFilter:
            "blur(12px)",
        }}
      >

        <div className="d-flex justify-content-between align-items-center flex-wrap">

          <div>

            <h1
              className="fw-bold text-white mb-1"
              style={{
                fontSize: "2.5rem",
              }}
            >
              👑 Admin Control Center
            </h1>

            <p
              className="text-light mb-0"
              style={{
                opacity: 0.7,
              }}
            >
              Smart analytics &
              management dashboard
            </p>

          </div>

          {/* PROFILE */}
          <div
            className="d-flex align-items-center px-4 py-2 mt-3 mt-md-0"
            style={{
              borderRadius: "50px",
              background:
                "rgba(255,255,255,0.08)",
              backdropFilter:
                "blur(12px)",
            }}
          >

            <div
              className="me-3 d-flex align-items-center justify-content-center"
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg,#06b6d4,#3b82f6)",
                color: "white",
                fontWeight: "bold",
              }}
            >
              A
            </div>

            <div>

              <h6 className="text-white mb-0">
                Super Admin
              </h6>

              <small
                className="text-light"
                style={{
                  opacity: 0.7,
                }}
              >
                System Access
              </small>

            </div>

          </div>

        </div>

      </div>

      <div className="container-fluid py-5 px-4">

        {/* ANALYTICS */}
        <div className="row mb-5">

          {/* CARD */}
          {[
            {
              title: "Users",
              value:
                stats?.totalUsers,
              icon: "👥",
              color:
                "linear-gradient(135deg,#3b82f6,#06b6d4)",
            },

            {
              title: "Students",
              value:
                stats?.totalStudents,
              icon: "🎓",
              color:
                "linear-gradient(135deg,#8b5cf6,#7c3aed)",
            },

            {
              title: "Managers",
              value:
                stats?.totalManagers,
              icon: "🧑‍💼",
              color:
                "linear-gradient(135deg,#f59e0b,#f97316)",
            },

            {
              title: "Colleges",
              value:
                stats?.totalColleges,
              icon: "🏫",
              color:
                "linear-gradient(135deg,#10b981,#059669)",
            },

            {
              title: "Reviews",
              value:
                stats?.totalReviews,
              icon: "⭐",
              color:
                "linear-gradient(135deg,#ec4899,#db2777)",
            },

            {
              title: "Featured",
              value:
                stats?.featuredColleges,
              icon: "🌟",
              color:
                "linear-gradient(135deg,#14b8a6,#06b6d4)",
            },

          ].map((item, index) => (

            <div
              className="col-lg-2 col-md-4 col-sm-6 mb-4"
              key={index}
            >

              <div
                className="p-4 h-100 position-relative overflow-hidden"
                style={{

                  borderRadius:
                    "24px",

                  background:
                    item.color,

                  color: "white",

                  boxShadow:
                    "0 15px 35px rgba(0,0,0,0.3)",

                }}
              >

                <div
                  style={{
                    fontSize: "2.5rem",
                  }}
                >
                  {item.icon}
                </div>

                <h2 className="fw-bold mt-3">
                  {item.value}
                </h2>

                <p className="mb-0">
                  {item.title}
                </p>

                {/* GLOW */}
                <div
                  style={{

                    width: "120px",
                    height: "120px",

                    background:
                      "rgba(255,255,255,0.15)",

                    position:
                      "absolute",

                    right: "-40px",
                    top: "-40px",

                    borderRadius:
                      "50%",

                  }}
                />

              </div>

            </div>

          ))}

        </div>

        {/* USERS TABLE */}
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

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>

              <h3 className="text-white fw-bold">

                👥 User Management

              </h3>

              <p
                className="text-light mb-0"
                style={{
                  opacity: 0.7,
                }}
              >

                Manage all users and roles

              </p>

            </div>

          </div>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead>

                <tr
                  style={{
                    color: "#94a3b8",
                  }}
                >

                  <th>
                    User
                  </th>

                  <th>
                    Email
                  </th>

                  <th>
                    Role
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {users.map(
                  (user) => (

                    <tr
                      key={
                        user._id
                      }
                      style={{
                        color: "white",
                      }}
                    >

                      <td>

                        <div className="d-flex align-items-center">

                          <div
                            className="me-3 d-flex align-items-center justify-content-center"
                            style={{

                              width: "45px",
                              height: "45px",

                              borderRadius:
                                "50%",

                              background:
                                "linear-gradient(135deg,#06b6d4,#3b82f6)",

                              fontWeight:
                                "bold",

                            }}
                          >

                            {
                              user.name?.charAt(
                                0
                              )
                            }

                          </div>

                          <div>

                            <h6 className="mb-0 text-white">

                              {
                                user.name
                              }

                            </h6>

                          </div>

                        </div>

                      </td>

                      <td>
                        {
                          user.email
                        }
                      </td>

                      <td>

                        <span
                          className="px-3 py-2"
                          style={{

                            borderRadius:
                              "50px",

                            background:
                              "rgba(59,130,246,0.2)",

                            color:
                              "#60a5fa",

                            fontSize:
                              "14px",

                          }}
                        >

                          {
                            user.role
                          }

                        </span>

                      </td>

                      <td>

                        <div className="d-flex gap-2 flex-wrap">

                          <button
                            className="btn btn-warning btn-sm rounded-pill"
                            onClick={() =>
                              updateRole(
                                user._id,
                                "manager"
                              )
                            }
                          >
                            Manager
                          </button>

                          <button
                            className="btn btn-secondary btn-sm rounded-pill"
                            onClick={() =>
                              updateRole(
                                user._id,
                                "student"
                              )
                            }
                          >
                            Student
                          </button>

                          <button
                            className="btn btn-success btn-sm rounded-pill"
                            onClick={() =>
                              updateRole(
                                user._id,
                                "admin"
                              )
                            }
                          >
                            Admin
                          </button>

                          <button
                            className="btn btn-danger btn-sm rounded-pill"
                            onClick={() =>
                              deleteUser(
                                user._id
                              )
                            }
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* COLLEGES */}
        <div>

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>

              <h3 className="text-white fw-bold">

                🏫 Colleges Overview

              </h3>

              <p
                className="text-light mb-0"
                style={{
                  opacity: 0.7,
                }}
              >

                Smart college analytics

              </p>

            </div>

          </div>

          <div className="row">

            {colleges.map(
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
                        "28px",

                      background:
                        "rgba(255,255,255,0.06)",

                      backdropFilter:
                        "blur(14px)",

                      border:
                        "1px solid rgba(255,255,255,0.08)",

                    }}
                  >

                    {/* IMAGE */}
                    <div className="position-relative">

                      <img
                        src={
                          college
                            .images?.[0]
                        }
                        className="card-img-top"
                        style={{

                          height:
                            "240px",

                          objectFit:
                            "cover",

                        }}
                      />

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

                      <h4 className="fw-bold">

                        {
                          college.name
                        }

                      </h4>

                      <p
                        className="mb-2"
                        style={{
                          opacity: 0.8,
                        }}
                      >

                        📍 {
                          college.city
                        },{" "}
                        {
                          college.state
                        }

                      </p>

                      <p
                        className="mb-4"
                        style={{
                          opacity: 0.8,
                        }}
                      >

                        💰 ₹ {
                          college.totalFees
                        }

                      </p>

                      <a
                        href={`/colleges/${college._id}`}
                        className="btn btn-primary rounded-pill mt-auto"
                      >

                        View Details →

                      </a>

                    </div>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      </div>

    </div>
  </>
);
};

export default AdminDashboard;