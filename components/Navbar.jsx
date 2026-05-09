"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

const Navbar = () => {

  const [user, setUser] =
    useState(null);

  useEffect(() => {

    loadUser();

    // AUTO UPDATE
    window.addEventListener(
      "storage",
      loadUser
    );

    return () => {

      window.removeEventListener(
        "storage",
        loadUser
      );

    };

  }, []);

  // LOAD USER
  const loadUser = () => {

    const storedUser =
      localStorage.getItem(
        "user"
      );

    if (storedUser) {

      setUser(
        JSON.parse(storedUser)
      );

    }

  };

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    window.location.href =
      "/";

  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top"
      style={{

        background:
          "rgba(2,6,23,0.9)",

        backdropFilter:
          "blur(12px)",

        borderBottom:
          "1px solid rgba(255,255,255,0.08)",

      }}
    >

      <div className="container">

        {/* LOGO */}
        <Link
          className="navbar-brand fw-bold"
          href="/"
          style={{
            fontSize: "1.5rem",
          }}
        >

          🎓 CollegeHub

        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >

          <span className="navbar-toggler-icon"></span>

        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          <ul className="navbar-nav ms-auto align-items-lg-center">

            {/* HOME */}
            <li className="nav-item me-2">

              <Link
                className="nav-link text-white"
                href="/"
              >

                Home

              </Link>

            </li>

            {/* COLLEGES */}
            <li className="nav-item me-2">

              <Link
                className="nav-link text-white"
                href="/colleges"
              >

                Colleges

              </Link>

            </li>

            {/* COMPARE */}
            <li className="nav-item me-3">

              <Link
                className="nav-link text-white"
                href="/compare"
              >

                Compare

              </Link>

            </li>

            {/* ADMIN */}
            {user?.role ===
              "admin" && (

              <li className="nav-item me-2">

                <Link
                  className="nav-link text-warning fw-bold"
                  href="/dashboard/admin"
                >

                  👑 Admin

                </Link>

              </li>

            )}

            {/* MANAGER */}
            {(user?.role ===
              "manager" ||
              user?.role ===
                "admin") && (

              <li className="nav-item me-2">

                <Link
                  className="nav-link text-info fw-bold"
                  href="/dashboard/manager"
                >

                  🧑‍💼 Manager

                </Link>

              </li>

            )}

            {/* STUDENT */}
            {user?.role ===
              "student" && (

              <li className="nav-item me-3">

                <Link
                  className="nav-link text-success fw-bold"
                  href="/dashboard/student"
                >

                  🎓 Dashboard

                </Link>

              </li>

            )}

            {/* LOGIN */}
            {!user && (
              <>

                <li className="nav-item me-2">

                  <Link
                    className="btn btn-outline-light rounded-pill px-4"
                    href="/login"
                  >

                    Login

                  </Link>

                </li>

                <li className="nav-item">

                  <Link
                    className="btn btn-primary rounded-pill px-4"
                    href="/register"
                  >

                    Register

                  </Link>

                </li>

              </>
            )}

            {/* USER PROFILE */}
            {user && (

              <div
                className="d-flex align-items-center ms-lg-3 mt-3 mt-lg-0 px-3 py-2"
                style={{

                  borderRadius:
                    "50px",

                  background:
                    "rgba(255,255,255,0.08)",

                  backdropFilter:
                    "blur(10px)",

                }}
              >

                {/* IMAGE */}
                <img
                  src={
                    user?.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="profile"
                  style={{

                    width: "45px",
                    height: "45px",

                    borderRadius:
                      "50%",

                    objectFit:
                      "cover",

                    border:
                      "2px solid #3b82f6",

                  }}
                />

                {/* DETAILS */}
                <div className="ms-3 me-3">

                  <h6 className="text-white mb-0">

                    {user?.name}

                  </h6>

                  <small
                    style={{

                      color:
                        "#94a3b8",

                      textTransform:
                        "capitalize",

                    }}
                  >

                    {user?.role}

                  </small>

                </div>

                {/* PROFILE */}
                <Link
                  href="/dashboard/student/profile"
                  className="btn btn-sm btn-primary rounded-pill me-2"
                >

                  Profile

                </Link>

                {/* LOGOUT */}
                <button
                  className="btn btn-sm btn-danger rounded-pill"
                  onClick={
                    handleLogout
                  }
                >

                  Logout

                </button>

              </div>

            )}

          </ul>

        </div>

      </div>

    </nav>
  );

};

export default Navbar;