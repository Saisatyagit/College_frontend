"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../../../services/api";
import Navbar from "../../../../../components/Navbar";
import { toast } from "react-toastify";

const AddCollegePage = () => {

  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({

      // BASIC
      name: "",
      slug: "",
      location: "",
      state: "",
      city: "",
      description: "",
      establishedYear: "",
      collegeType: "Private",
      ranking: "",
      rating: "",
      totalFees: "",

      // IMAGES
      image: "",
      logo: "",
      website: "",

      // COURSE
      courseName: "",
      duration: "",
      fees: "",
      eligibility: "",
      seats: "",

      // FACILITIES
      facilities: "",

      // EXAMS
      entranceExams: "",

      // ADMISSION
      admissionProcess: "",

      // FEATURED
      featured: false,

      // PLACEMENTS
      highestPackage: "",
      averagePackage: "",
      medianPackage: "",
      placementPercentage: "",
      internshipPercentage: "",
      topRecruiters: "",
      placementYear: "",

    });

  // HANDLE CHANGE
  const handleChange = (e) => {

    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData({
      ...formData,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    });

  };

  // HANDLE SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const token =
          localStorage.getItem(
            "token"
          );

        // FINAL PAYLOAD
        const collegeData = {

          // BASIC
          name: formData.name,

          slug: formData.slug,

          location:
            formData.location,

          state: formData.state,

          city: formData.city,

          description:
            formData.description,

          establishedYear:
            Number(
              formData.establishedYear
            ),

          collegeType:
            formData.collegeType,

          ranking: Number(
            formData.ranking
          ),

          rating: Number(
            formData.rating
          ),

          totalFees: Number(
            formData.totalFees
          ),

          // IMAGES
          images: [
            formData.image,
          ],

          logo: formData.logo,

          website:
            formData.website,

          // COURSE
          courses: [
            {
              courseName:
                formData.courseName,

              duration:
                formData.duration,

              fees: Number(
                formData.fees
              ),

              eligibility:
                formData.eligibility,

              seats: Number(
                formData.seats
              ),
            },
          ],

          // FACILITIES
          facilities:
            formData.facilities
              .split(","),

          // EXAMS
          entranceExams:
            formData.entranceExams
              .split(","),

          // ADMISSION
          admissionProcess:
            formData.admissionProcess,

          // FEATURED
          featured:
            formData.featured,

          // PLACEMENTS
          placements: {

            highestPackage:
              Number(
                formData.highestPackage
              ),

            averagePackage:
              Number(
                formData.averagePackage
              ),

            medianPackage:
              Number(
                formData.medianPackage
              ),

            placementPercentage:
              Number(
                formData.placementPercentage
              ),

            internshipPercentage:
              Number(
                formData.internshipPercentage
              ),

            topRecruiters:
              formData.topRecruiters
                .split(","),

            placementYear:
              Number(
                formData.placementYear
              ),

          },

        };

        const { data } =
          await api.post(
            "/colleges",
            collegeData,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        toast.success(data.message);

        setLoading(false);

        router.push(
          "/colleges"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          error.response?.data?.message
        );

        setLoading(false);

      }

    };

  return (
    <>
      <Navbar />

      <div className="add-college-page">

        {/* BACKGROUND */}
        <div className="bg-circle circle1"></div>
        <div className="bg-circle circle2"></div>
        <div className="bg-circle circle3"></div>

        {/* FLOATING ICONS */}
        <div className="floating-icon icon1">🎓</div>
        <div className="floating-icon icon2">🚀</div>
        <div className="floating-icon icon3">🏫</div>
        <div className="floating-icon icon4">⭐</div>

        <div className="container py-5 position-relative">

          <div className="row justify-content-center">

            <div className="col-lg-10">

              <div className="glass-card">

                <div className="card-glow"></div>

                <div className="card-body-custom">

                  {/* HEADER */}
                  <div className="text-center mb-5">

                    <div className="top-badge">
                      ✨ AI Powered College Portal
                    </div>

                    <h1 className="main-title">
                      Add New College
                    </h1>

                    <p className="sub-title">
                      Create premium futuristic college profiles
                    </p>

                  </div>

                  <form onSubmit={handleSubmit}>

                    {/* BASIC */}
                    <div className="section-box">

                      <h3 className="section-title">
                        📌 Basic Details
                      </h3>

                      <div className="mb-4">

                        <label className="custom-label">
                          College Name
                        </label>

                        <input
                          type="text"
                          className="form-control custom-input"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="mb-4">

                        <label className="custom-label">
                          Slug
                        </label>

                        <input
                          type="text"
                          className="form-control custom-input"
                          placeholder="iit-hyderabad"
                          name="slug"
                          value={formData.slug}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="row">

                        <div className="col-md-4 mb-4">

                          <label className="custom-label">
                            Location
                          </label>

                          <input
                            type="text"
                            className="form-control custom-input"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-4 mb-4">

                          <label className="custom-label">
                            City
                          </label>

                          <input
                            type="text"
                            className="form-control custom-input"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-4 mb-4">

                          <label className="custom-label">
                            State
                          </label>

                          <input
                            type="text"
                            className="form-control custom-input"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                          />

                        </div>

                      </div>

                    </div>

                    {/* COLLEGE INFO */}
                    <div className="section-box">

                      <h3 className="section-title">
                        🏫 College Information
                      </h3>

                      <div className="row">

                        <div className="col-md-6 mb-4">

                          <label className="custom-label">
                            Established Year
                          </label>

                          <input
                            type="number"
                            className="form-control custom-input"
                            name="establishedYear"
                            value={formData.establishedYear}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-6 mb-4">

                          <label className="custom-label">
                            College Type
                          </label>

                          <select
                            className="form-select custom-input"
                            name="collegeType"
                            value={formData.collegeType}
                            onChange={handleChange}
                          >

                            <option value="Government">
                              Government
                            </option>

                            <option value="Private">
                              Private
                            </option>

                            <option value="Autonomous">
                              Autonomous
                            </option>

                          </select>

                        </div>

                      </div>

                      <div className="row">

                        <div className="col-md-4 mb-4">

                          <input
                            type="number"
                            className="form-control custom-input"
                            placeholder="Total Fees"
                            name="totalFees"
                            value={formData.totalFees}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-4 mb-4">

                          <input
                            type="number"
                            className="form-control custom-input"
                            placeholder="Ranking"
                            name="ranking"
                            value={formData.ranking}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-4 mb-4">

                          <input
                            type="number"
                            step="0.1"
                            className="form-control custom-input"
                            placeholder="Rating"
                            name="rating"
                            value={formData.rating}
                            onChange={handleChange}
                          />

                        </div>

                      </div>

                    </div>

                    {/* MEDIA */}
                    <div className="section-box">

                      <h3 className="section-title">
                        🖼 Media & Website
                      </h3>

                      <div className="mb-4">

                        <input
                          type="text"
                          className="form-control custom-input"
                          placeholder="College Image URL"
                          name="image"
                          value={formData.image}
                          onChange={handleChange}
                        />

                      </div>

                      <div className="mb-4">

                        <input
                          type="text"
                          className="form-control custom-input"
                          placeholder="Logo URL"
                          name="logo"
                          value={formData.logo}
                          onChange={handleChange}
                        />

                      </div>

                      <div className="mb-4">

                        <input
                          type="text"
                          className="form-control custom-input"
                          placeholder="Website URL"
                          name="website"
                          value={formData.website}
                          onChange={handleChange}
                        />

                      </div>

                    </div>

                    {/* COURSE DETAILS */}
                    <div className="section-box">

                      <h3 className="section-title">
                        📚 Course Details
                      </h3>

                      <div className="row">

                        <div className="col-md-6 mb-4">

                          <input
                            type="text"
                            className="form-control custom-input"
                            placeholder="Course Name"
                            name="courseName"
                            value={formData.courseName}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-6 mb-4">

                          <input
                            type="text"
                            className="form-control custom-input"
                            placeholder="Duration"
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                          />

                        </div>

                      </div>

                    </div>

                    {/* FACILITIES */}
                    <div className="section-box">

                      <h3 className="section-title">
                        🏢 Facilities
                      </h3>

                      <input
                        type="text"
                        className="form-control custom-input"
                        placeholder="Library, Hostel, WiFi"
                        name="facilities"
                        value={formData.facilities}
                        onChange={handleChange}
                      />

                    </div>

                    {/* PLACEMENTS */}
                    <div className="section-box">

                      <h3 className="section-title">
                        🚀 Placement Details
                      </h3>

                      <div className="row">

                        <div className="col-md-4 mb-4">

                          <input
                            type="number"
                            className="form-control custom-input"
                            placeholder="Highest Package"
                            name="highestPackage"
                            value={formData.highestPackage}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-4 mb-4">

                          <input
                            type="number"
                            className="form-control custom-input"
                            placeholder="Average Package"
                            name="averagePackage"
                            value={formData.averagePackage}
                            onChange={handleChange}
                          />

                        </div>

                        <div className="col-md-4 mb-4">

                          <input
                            type="number"
                            className="form-control custom-input"
                            placeholder="Placement %"
                            name="placementPercentage"
                            value={formData.placementPercentage}
                            onChange={handleChange}
                          />

                        </div>

                      </div>

                    </div>

                    {/* DESCRIPTION */}
                    <div className="section-box">

                      <h3 className="section-title">
                        📝 Description
                      </h3>

                      <textarea
                        rows="6"
                        className="form-control custom-input"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                      ></textarea>

                    </div>

                    {/* FEATURED */}
                    <div className="feature-box">

                      <input
                        type="checkbox"
                        className="form-check-input feature-check"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleChange}
                      />

                      <label className="feature-label">
                        🌟 Featured College
                      </label>

                    </div>

                    {/* BUTTON */}
                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={loading}
                    >

                      {loading
                        ? "Adding College..."
                        : "Add College 🚀"}

                    </button>

                  </form>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* CSS */}
        <style jsx>{`

          .add-college-page{
            min-height:100vh;
            overflow:hidden;
            position:relative;

            background:
              linear-gradient(
                135deg,
                #020617,
                #0f172a,
                #111827
              );

            color:white;
          }

          .bg-circle{
            position:absolute;
            border-radius:50%;
            filter:blur(120px);
            opacity:0.3;
          }

          .circle1{
            width:350px;
            height:350px;
            background:#06b6d4;
            top:-100px;
            left:-100px;
          }

          .circle2{
            width:400px;
            height:400px;
            background:#8b5cf6;
            bottom:-120px;
            right:-120px;
          }

          .circle3{
            width:250px;
            height:250px;
            background:#ec4899;
            top:40%;
            left:40%;
          }

          .floating-icon{
            position:absolute;
            font-size:50px;
            opacity:0.12;
            animation:float 6s ease-in-out infinite;
          }

          .icon1{
            top:10%;
            left:5%;
          }

          .icon2{
            top:25%;
            right:8%;
          }

          .icon3{
            bottom:20%;
            left:10%;
          }

          .icon4{
            bottom:12%;
            right:12%;
          }

          @keyframes float{

            0%{
              transform:translateY(0px);
            }

            50%{
              transform:translateY(-25px);
            }

            100%{
              transform:translateY(0px);
            }

          }

          .glass-card{
            border-radius:35px;

            background:
              rgba(255,255,255,0.06);

            border:
              1px solid rgba(255,255,255,0.08);

            backdrop-filter:blur(18px);

            overflow:hidden;

            position:relative;

            box-shadow:
              0 25px 60px rgba(0,0,0,0.35);
          }

          .card-body-custom{
            padding:50px;
            position:relative;
            z-index:2;
          }

          .top-badge{
            display:inline-block;

            padding:12px 24px;

            border-radius:50px;

            background:
              rgba(255,255,255,0.08);

            margin-bottom:20px;
          }

          .main-title{
            font-size:4rem;

            font-weight:900;

            background:
              linear-gradient(
                90deg,
                #38bdf8,
                #8b5cf6,
                #ec4899
              );

            -webkit-background-clip:text;
            -webkit-text-fill-color:transparent;
          }

          .sub-title{
            opacity:0.8;
          }

          .section-box{
            margin-bottom:40px;

            padding:30px;

            border-radius:28px;

            background:
              rgba(255,255,255,0.04);

            border:
              1px solid rgba(255,255,255,0.06);
          }

          .section-title{
            margin-bottom:25px;
            color:#38bdf8;
            font-weight:700;
          }

          .custom-label{
            margin-bottom:10px;
            font-weight:600;
            color:#cbd5e1;
          }

          .custom-input{
            height:60px;

            border-radius:18px;

            background:
              rgba(255,255,255,0.06);

            border:
              1px solid rgba(255,255,255,0.08);

            color:white;

            transition:0.4s ease;
          }

          textarea.custom-input{
            height:auto;
            padding-top:18px;
          }

          .custom-input:focus{
            background:
              rgba(255,255,255,0.1);

            border:
              1px solid #38bdf8;

            box-shadow:
              0 0 20px rgba(56,189,248,0.35);

            color:white;
          }

          .custom-input::placeholder{
            color:#94a3b8;
          }

          .feature-box{
            display:flex;
            gap:15px;
            align-items:center;
            margin-bottom:30px;
          }

          .feature-check{
            width:22px;
            height:22px;
          }

          .submit-btn{
            width:100%;

            height:65px;

            border:none;

            border-radius:22px;

            color:white;

            font-size:18px;

            font-weight:800;

            background:
              linear-gradient(
                90deg,
                #06b6d4,
                #3b82f6,
                #8b5cf6
              );

            transition:0.4s ease;
          }

          .submit-btn:hover{
            transform:
              translateY(-4px)
              scale(1.02);
          }

          @media(max-width:768px){

            .card-body-custom{
              padding:25px;
            }

            .main-title{
              font-size:2.5rem;
            }

            .floating-icon{
              font-size:30px;
            }

          }

        `}</style>

      </div>

    </>
  );
};

export default AddCollegePage;