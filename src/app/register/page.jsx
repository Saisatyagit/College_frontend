"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import api from "../../../services/api";

import Navbar from "../../../components/Navbar";

import {
  toast,
} from "react-toastify";

import {
  User,
  Mail,
  Lock,
  GraduationCap,
  ShieldCheck,
  Briefcase,
} from "lucide-react";

const RegisterPage = () => {

  const router =
    useRouter();

  const [formData, setFormData] =
    useState({

      name: "",
      email: "",
      password: "",
      role: "student",

    });

  const [loading, setLoading] =
    useState(false);

  // HANDLE CHANGE
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  // HANDLE SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const { data } =
          await api.post(
            "/auth/register",
            formData
          );

        toast.success(
          "Account Created Successfully 🚀"
        );

        setLoading(false);

        setTimeout(() => {

          router.push(
            "/login"
          );

        }, 1500);

      } catch (error) {

        console.log(error);

        toast.error(
          error.response?.data
            ?.message
        );

        setLoading(false);

      }

    };

  return (
    <>
      <Navbar />

      {/* MAIN BACKGROUND */}
      <div
        className="min-vh-100 position-relative overflow-hidden d-flex align-items-center"
        style={{

          background:
            "linear-gradient(135deg,#0f172a,#1e1b4b,#312e81)",

        }}
      >

        {/* GLOW EFFECTS */}
        <div
          style={{

            width: "350px",
            height: "350px",

            background:
              "#7c3aed",

            filter:
              "blur(120px)",

            position:
              "absolute",

            top: "-80px",
            left: "-80px",

            opacity: 0.5,

          }}
        />

        <div
          style={{

            width: "300px",
            height: "300px",

            background:
              "#06b6d4",

            filter:
              "blur(120px)",

            position:
              "absolute",

            bottom: "-80px",
            right: "-80px",

            opacity: 0.4,

          }}
        />

        <div className="container position-relative">

          <div className="row align-items-center">

            {/* LEFT SIDE */}
            <div className="col-lg-6 text-white mb-5 mb-lg-0">

              <div className="pe-lg-5">

                <div
                  className="d-inline-flex align-items-center px-4 py-2 mb-4"
                  style={{

                    borderRadius:
                      "50px",

                    background:
                      "rgba(255,255,255,0.1)",

                    backdropFilter:
                      "blur(10px)",

                  }}
                >

                  <GraduationCap
                    size={22}
                    className="me-2"
                  />

                  Smart College Platform

                </div>

                <h1
                  className="fw-bold mb-4"
                  style={{

                    fontSize:
                      "4rem",

                    lineHeight:
                      "1.1",

                  }}
                >

                  Build Your
                  <br />

                  Academic
                  Future 🚀

                </h1>

                <p
                  className="mb-5"
                  style={{

                    fontSize:
                      "1.1rem",

                    opacity: 0.8,

                    lineHeight:
                      "1.8",

                  }}
                >

                  Discover colleges,
                  compare placements,
                  save favorites and
                  explore opportunities
                  with our modern
                  platform.

                </p>

                {/* FEATURES */}
                <div className="row">

                  <div className="col-md-6 mb-4">

                    <div
                      className="p-4 h-100"
                      style={{

                        borderRadius:
                          "20px",

                        background:
                          "rgba(255,255,255,0.08)",

                        backdropFilter:
                          "blur(10px)",

                      }}
                    >

                      <GraduationCap
                        size={35}
                        className="mb-3 text-info"
                      />

                      <h5>
                        Compare Colleges
                      </h5>

                      <p
                        className="mb-0"
                        style={{
                          opacity: 0.7,
                        }}
                      >

                        Analyze rankings,
                        placements &
                        fees.

                      </p>

                    </div>

                  </div>

                  <div className="col-md-6 mb-4">

                    <div
                      className="p-4 h-100"
                      style={{

                        borderRadius:
                          "20px",

                        background:
                          "rgba(255,255,255,0.08)",

                        backdropFilter:
                          "blur(10px)",

                      }}
                    >

                      <ShieldCheck
                        size={35}
                        className="mb-3 text-success"
                      />

                      <h5>
                        Secure Platform
                      </h5>

                      <p
                        className="mb-0"
                        style={{
                          opacity: 0.7,
                        }}
                      >

                        Protected login
                        with role-based
                        access.

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-5 offset-lg-1">

              <div
                className="card border-0 shadow-lg"
                style={{

                  borderRadius:
                    "30px",

                  background:
                    "rgba(255,255,255,0.12)",

                  backdropFilter:
                    "blur(18px)",

                  border:
                    "1px solid rgba(255,255,255,0.15)",

                }}
              >

                <div className="card-body p-5">

                  {/* HEADER */}
                  <div className="text-center mb-5">

                    <div
                      className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                      style={{

                        width: "90px",
                        height: "90px",

                        borderRadius:
                          "50%",

                        background:
                          "linear-gradient(135deg,#06b6d4,#3b82f6)",

                        fontSize:
                          "40px",

                      }}
                    >

                      🎓

                    </div>

                    <h2 className="fw-bold text-white">

                      Create Account

                    </h2>

                    <p
                      className="text-light"
                      style={{
                        opacity: 0.8,
                      }}
                    >

                      Start your journey today

                    </p>

                  </div>

                  {/* FORM */}
                  <form
                    onSubmit={
                      handleSubmit
                    }
                  >

                    {/* NAME */}
                    <div className="mb-4">

                      <label className="form-label text-white">

                        Full Name

                      </label>

                      <div className="input-group">

                        <span className="input-group-text border-0 bg-white">

                          <User size={18} />

                        </span>

                        <input
                          type="text"
                          className="form-control border-0"
                          name="name"
                          placeholder="John Doe"
                          value={
                            formData.name
                          }
                          onChange={
                            handleChange
                          }
                          required
                          style={{

                            height:
                              "55px",

                          }}
                        />

                      </div>

                    </div>

                    {/* EMAIL */}
                    <div className="mb-4">

                      <label className="form-label text-white">

                        Email

                      </label>

                      <div className="input-group">

                        <span className="input-group-text border-0 bg-white">

                          <Mail size={18} />

                        </span>

                        <input
                          type="email"
                          className="form-control border-0"
                          name="email"
                          placeholder="Enter email"
                          value={
                            formData.email
                          }
                          onChange={
                            handleChange
                          }
                          required
                          style={{

                            height:
                              "55px",

                          }}
                        />

                      </div>

                    </div>

                    {/* PASSWORD */}
                    <div className="mb-4">

                      <label className="form-label text-white">

                        Password

                      </label>

                      <div className="input-group">

                        <span className="input-group-text border-0 bg-white">

                          <Lock size={18} />

                        </span>

                        <input
                          type="password"
                          className="form-control border-0"
                          name="password"
                          placeholder="Enter password"
                          value={
                            formData.password
                          }
                          onChange={
                            handleChange
                          }
                          required
                          style={{

                            height:
                              "55px",

                          }}
                        />

                      </div>

                    </div>

                    {/* ROLE */}
                    <div className="mb-5">

                      <label className="form-label text-white">

                        Select Role

                      </label>

                      <div className="input-group">

                        <span className="input-group-text border-0 bg-white">

                          <Briefcase size={18} />

                        </span>

                        <select
                          className="form-select border-0"
                          name="role"
                          value={
                            formData.role
                          }
                          onChange={
                            handleChange
                          }
                          style={{

                            height:
                              "55px",

                          }}
                        >

                          <option value="student">
                            🎓 Student
                          </option>

                          <option value="manager">
                            🧑‍💼 Manager
                          </option>

                          <option value="admin">
                            👑 Admin
                          </option>

                        </select>

                      </div>

                    </div>

                    {/* BUTTON */}
                    <button
                      type="submit"
                      className="btn w-100 fw-bold text-white"
                      disabled={
                        loading
                      }
                      style={{

                        background:
                          "linear-gradient(90deg,#06b6d4,#3b82f6)",

                        border:
                          "none",

                        height:
                          "58px",

                        borderRadius:
                          "16px",

                        fontSize:
                          "18px",

                      }}
                    >

                      {loading
                        ? "Creating Account..."
                        : "Create Account 🚀"}

                    </button>

                  </form>

                  {/* LOGIN */}
                  <div className="text-center mt-4">

                    <p className="text-light">

                      Already have an account?

                      {" "}

                      <a
                        href="/login"
                        className="text-warning fw-bold text-decoration-none"
                      >

                        Login

                      </a>

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );

};

export default RegisterPage;