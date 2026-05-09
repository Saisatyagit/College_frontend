"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import api from "../../../services/api";

import Navbar from "../../../components/Navbar";

import {
  toast,
} from "react-toastify";

import {
  Mail,
  Lock,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const LoginPage = () => {

  const router =
    useRouter();

  const [formData, setFormData] =
    useState({

      email: "",
      password: "",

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

  // HANDLE LOGIN
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const { data } =
          await api.post(
            "/auth/login",
            formData
          );

        // STORE TOKEN
        localStorage.setItem(
          "token",
          data.token
        );

        // STORE USER
        localStorage.setItem(
          "user",
          JSON.stringify(
            data.user
          )
        );

        toast.success(
          "Login Successful 🚀"
        );

        setLoading(false);

        // ROLE BASED REDIRECT
        if (
          data.user.role ===
          "admin"
        ) {

          router.push(
            "/dashboard/admin"
          );

        }

        else if (
          data.user.role ===
          "manager"
        ) {

          router.push(
            "/dashboard/manager"
          );

        }

        else {

          router.push(
            "/dashboard/student"
          );

        }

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

      {/* MAIN */}
      <div
        className="min-vh-100 position-relative overflow-hidden d-flex align-items-center"
        style={{

          background:
            "linear-gradient(135deg,#020617,#0f172a,#1e1b4b)",

        }}
      >

        {/* GLOW EFFECT */}
        <div
          style={{

            width: "350px",
            height: "350px",

            background:
              "#3b82f6",

            filter:
              "blur(120px)",

            position:
              "absolute",

            top: "-80px",
            left: "-80px",

            opacity: 0.4,

          }}
        />

        <div
          style={{

            width: "320px",
            height: "320px",

            background:
              "#7c3aed",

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

                {/* BADGE */}
                <div
                  className="d-inline-flex align-items-center px-4 py-2 mb-4"
                  style={{

                    borderRadius:
                      "50px",

                    background:
                      "rgba(255,255,255,0.08)",

                    backdropFilter:
                      "blur(10px)",

                  }}
                >

                  <Sparkles
                    size={18}
                    className="me-2 text-warning"
                  />

                  Future Ready College Platform

                </div>

                {/* TITLE */}
                <h1
                  className="fw-bold mb-4"
                  style={{

                    fontSize:
                      "4rem",

                    lineHeight:
                      "1.1",

                  }}
                >

                  Welcome
                  <br />

                  Back 👋

                </h1>

                {/* DESC */}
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

                  Login to explore top
                  colleges, compare
                  placements, save
                  favorites and manage
                  your personalized
                  dashboard.

                </p>

                {/* FEATURE CARDS */}
                <div className="row">

                  {/* CARD */}
                  <div className="col-md-6 mb-4">

                    <div
                      className="p-4 h-100"
                      style={{

                        borderRadius:
                          "22px",

                        background:
                          "rgba(255,255,255,0.08)",

                        backdropFilter:
                          "blur(10px)",

                      }}
                    >

                      <GraduationCap
                        size={36}
                        className="mb-3 text-info"
                      />

                      <h5>
                        Smart Compare
                      </h5>

                      <p
                        className="mb-0"
                        style={{
                          opacity: 0.7,
                        }}
                      >

                        Compare colleges,
                        placements and
                        reviews instantly.

                      </p>

                    </div>

                  </div>

                  {/* CARD */}
                  <div className="col-md-6 mb-4">

                    <div
                      className="p-4 h-100"
                      style={{

                        borderRadius:
                          "22px",

                        background:
                          "rgba(255,255,255,0.08)",

                        backdropFilter:
                          "blur(10px)",

                      }}
                    >

                      <ShieldCheck
                        size={36}
                        className="mb-3 text-success"
                      />

                      <h5>
                        Secure Access
                      </h5>

                      <p
                        className="mb-0"
                        style={{
                          opacity: 0.7,
                        }}
                      >

                        Role-based secure
                        authentication for
                        students & admins.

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
                    "rgba(255,255,255,0.10)",

                  backdropFilter:
                    "blur(18px)",

                  border:
                    "1px solid rgba(255,255,255,0.12)",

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

                      🔐

                    </div>

                    <h2 className="fw-bold text-white">

                      Login Account

                    </h2>

                    <p
                      className="text-light"
                      style={{
                        opacity: 0.8,
                      }}
                    >

                      Continue your journey

                    </p>

                  </div>

                  {/* FORM */}
                  <form
                    onSubmit={
                      handleSubmit
                    }
                  >

                    {/* EMAIL */}
                    <div className="mb-4">

                      <label className="form-label text-white">

                        Email Address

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
                              "56px",

                          }}
                        />

                      </div>

                    </div>

                    {/* PASSWORD */}
                    <div className="mb-5">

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
                              "56px",

                          }}
                        />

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

                        boxShadow:
                          "0 10px 30px rgba(59,130,246,0.4)",

                      }}
                    >

                      {loading
                        ? "Logging In..."
                        : "Login 🚀"}

                    </button>

                  </form>

                  {/* REGISTER */}
                  <div className="text-center mt-4">

                    <p className="text-light">

                      Don't have an account?

                      {" "}

                      <a
                        href="/register"
                        className="text-warning fw-bold text-decoration-none"
                      >

                        Register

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

export default LoginPage;