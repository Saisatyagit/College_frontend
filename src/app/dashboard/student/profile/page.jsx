"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import Navbar from "../../../../../components/Navbar";

import api from "../../../../../services/api";

import {
  toast,
} from "react-toastify";

const ProfilePage = () => {

  const router =
    useRouter();

  const [formData, setFormData] =
    useState({

      name: "",
      email: "",
      phone: "",
      city: "",
      bio: "",
      profileImage: "",

    });

  const [loading, setLoading] =
    useState(false);

  // LOAD USER
  useEffect(() => {

    const user =
      JSON.parse(
        localStorage.getItem(
          "user"
        )
      );

    if (user) {

      setFormData({

        name:
          user.name || "",

        email:
          user.email || "",

        phone:
          user.phone || "",

        city:
          user.city || "",

        bio:
          user.bio || "",

        profileImage:
          user.profileImage || "",

      });

    }

  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  // UPDATE PROFILE
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const token =
          localStorage.getItem(
            "token"
          );

        const { data } =
          await api.put(

            "/users/profile",

            formData,

            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }

          );

        // UPDATE LOCAL STORAGE
        localStorage.setItem(

          "user",

          JSON.stringify(
            data.user
          )

        );

        toast.success(
          data.message
        );

        setLoading(false);

        // REDIRECT
        setTimeout(() => {

          router.push(
            "/dashboard/student"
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

      <div
        className="min-vh-100 py-5"
        style={{
          background:
            "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        }}
      >

        <div className="container">

          <div className="row justify-content-center">

            <div className="col-lg-8">

              <div
                className="p-5"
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

                {/* HEADER */}
                <div className="text-center mb-5">

                  {/* IMAGE */}
                  <img
                    src={
                      formData.profileImage ||
                      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    alt="profile"
                    style={{

                      width: "130px",
                      height: "130px",

                      borderRadius:
                        "50%",

                      objectFit:
                        "cover",

                      border:
                        "5px solid #3b82f6",

                      boxShadow:
                        "0 10px 40px rgba(59,130,246,0.4)",

                    }}
                  />

                  <h1 className="text-white fw-bold mt-4">

                    My Profile 👤

                  </h1>

                  <p
                    className="text-light"
                    style={{
                      opacity: 0.7,
                    }}
                  >

                    Manage your account information

                  </p>

                </div>

                {/* FORM */}
                <form
                  onSubmit={
                    handleSubmit
                  }
                >

                  <div className="row">

                    {/* NAME */}
                    <div className="col-md-6 mb-4">

                      <label className="form-label text-white">

                        Full Name

                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={
                          formData.name
                        }
                        onChange={
                          handleChange
                        }
                        style={{

                          height:
                            "55px",

                          borderRadius:
                            "14px",

                          border:
                            "none",

                        }}
                      />

                    </div>

                    {/* EMAIL */}
                    <div className="col-md-6 mb-4">

                      <label className="form-label text-white">

                        Email

                      </label>

                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={
                          formData.email
                        }
                        disabled
                        style={{

                          height:
                            "55px",

                          borderRadius:
                            "14px",

                          border:
                            "none",

                        }}
                      />

                    </div>

                    {/* PHONE */}
                    <div className="col-md-6 mb-4">

                      <label className="form-label text-white">

                        Phone

                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="phone"
                        value={
                          formData.phone
                        }
                        onChange={
                          handleChange
                        }
                        style={{

                          height:
                            "55px",

                          borderRadius:
                            "14px",

                          border:
                            "none",

                        }}
                      />

                    </div>

                    {/* CITY */}
                    <div className="col-md-6 mb-4">

                      <label className="form-label text-white">

                        City

                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={
                          formData.city
                        }
                        onChange={
                          handleChange
                        }
                        style={{

                          height:
                            "55px",

                          borderRadius:
                            "14px",

                          border:
                            "none",

                        }}
                      />

                    </div>

                    {/* IMAGE URL */}
                    <div className="col-12 mb-4">

                      <label className="form-label text-white">

                        Profile Image URL

                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="profileImage"
                        value={
                          formData.profileImage
                        }
                        onChange={
                          handleChange
                        }
                        style={{

                          height:
                            "55px",

                          borderRadius:
                            "14px",

                          border:
                            "none",

                        }}
                      />

                    </div>

                    {/* BIO */}
                    <div className="col-12 mb-4">

                      <label className="form-label text-white">

                        Bio

                      </label>

                      <textarea
                        className="form-control"
                        rows="5"
                        name="bio"
                        value={
                          formData.bio
                        }
                        onChange={
                          handleChange
                        }
                        style={{

                          borderRadius:
                            "14px",

                          border:
                            "none",

                        }}
                      />

                    </div>

                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 fw-bold"
                    disabled={loading}
                    style={{

                      height:
                        "55px",

                      borderRadius:
                        "16px",

                      fontSize:
                        "18px",

                    }}
                  >

                    {loading
                      ? "Updating..."
                      : "Update Profile 🚀"}

                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );

};

export default ProfilePage;