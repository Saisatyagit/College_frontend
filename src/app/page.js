"use client";

import {
  useEffect,
  useState,
} from "react";

import CollegeCard from "../../components/CollegeCard";

import api from "../../services/api";

import Hero from "../../components/Hero";

import Navbar from "../../components/Navbar";

export default function HomePage() {

  const [colleges, setColleges] =
    useState([]);

  useEffect(() => {

    fetchColleges();

  }, []);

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
              "blur(170px)",

            position:
              "absolute",

            top: "-150px",
            left: "-150px",

            opacity: 0.25,

          }}
        />

        <div
          style={{

            width: "450px",
            height: "450px",

            background:
              "#8b5cf6",

            filter:
              "blur(170px)",

            position:
              "absolute",

            bottom: "-150px",
            right: "-150px",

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

        {/* HERO */}
        <Hero />

        <div className="container py-5 position-relative">

          {/* HEADER */}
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

              🚀 Smart College Discovery Platform

            </div>

            <h1
              className="fw-bold text-white mb-3"
              style={{
                fontSize: "4rem",
              }}
            >

              Featured Colleges

            </h1>

            <p
              className="text-light"
              style={{
                opacity: 0.75,
                fontSize: "1.1rem",
              }}
            >

              Discover top universities,
              placements, reviews and
              compare colleges with
              futuristic experience.

            </p>

          </div>

          {/* STATS */}
          <div className="row mb-5">

            <div className="col-md-4 mb-4">

              <div
                className="p-4 text-center h-100"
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

                <h1 className="display-4 fw-bold">

                  {
                    colleges.length
                  }+

                </h1>

                <h5>

                  Top Colleges

                </h5>

              </div>

            </div>

            <div className="col-md-4 mb-4">

              <div
                className="p-4 text-center h-100"
                style={{

                  borderRadius:
                    "30px",

                  background:
                    "linear-gradient(135deg,#ec4899,#7c3aed)",

                  color: "white",

                  boxShadow:
                    "0 20px 50px rgba(236,72,153,0.4)",

                }}
              >

                <h1 className="display-4 fw-bold">

                  95%

                </h1>

                <h5>

                  Placement Success

                </h5>

              </div>

            </div>

            <div className="col-md-4 mb-4">

              <div
                className="p-4 text-center h-100"
                style={{

                  borderRadius:
                    "30px",

                  background:
                    "linear-gradient(135deg,#11998e,#38ef7d)",

                  color: "white",

                  boxShadow:
                    "0 20px 50px rgba(56,239,125,0.3)",

                }}
              >

                <h1 className="display-4 fw-bold">

                  24/7

                </h1>

                <h5>

                  Student Support

                </h5>

              </div>

            </div>

          </div>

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
}