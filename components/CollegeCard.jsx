"use client";

import Link from "next/link";

const CollegeCard = ({ college }) => {

  return (

    <div className="college-card">

      {/* GLOW */}
      <div className="card-glow"></div>

      {/* IMAGE */}
      <div className="image-box">

        <img
          src={
            college.images?.[0] ||
            "https://images.unsplash.com/photo-1562774053-701939374585"
          }
          alt={college.name}
          className="college-image"
        />

        <div className="image-overlay"></div>

        <div className="rating-badge">
          ⭐ {college.rating || "4.5"}
        </div>

      </div>

      {/* CONTENT */}
      <div className="content">

        <h2 className="college-name">
          {college.name}
        </h2>

        <p className="location">
          📍 {college.city}, {college.state}
        </p>

        <div className="info-grid">

          <div className="info-box">
            <span className="label">
              Fees
            </span>

            <span className="value">
              ₹ {college.totalFees || "N/A"}
            </span>
          </div>

          <div className="info-box">
            <span className="label">
              Placement
            </span>

            <span className="value">
              {college.placements?.placementPercentage || 90}%
            </span>
          </div>

        </div>

        {/* PACKAGE */}
        <div className="package-box">

          🚀 Highest Package:
          <strong>
            {" "}
            ₹ {college.placements?.highestPackage || "25 LPA"}
          </strong>

        </div>

        {/* FACILITIES */}
        <div className="facility-wrapper">

          {college.facilities?.slice(0, 3).map((facility, index) => (

            <span
              key={index}
              className="facility-tag"
            >
              {facility}
            </span>

          ))}

        </div>

        {/* BUTTONS */}
        <div className="button-group">

          <Link
            href={`/colleges/${college._id}`}
            className="details-btn"
          >
            View Details
          </Link>

          <Link
            href={`/compare`}
            className="compare-btn"
          >
            Compare
          </Link>

        </div>

      </div>

      {/* CSS */}
      <style jsx>{`

        .college-card{
          position:relative;

          overflow:hidden;

          border-radius:32px;

          background:
            rgba(255,255,255,0.07);

          border:
            1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(18px);

          transition:0.5s ease;

          box-shadow:
            0 20px 50px rgba(0,0,0,0.35);

          height:100%;
        }

        .college-card:hover{

          transform:
            translateY(-12px)
            scale(1.02);

          box-shadow:
            0 25px 70px rgba(56,189,248,0.3);

          border:
            1px solid rgba(56,189,248,0.35);
        }

        /* GLOW */

        .card-glow{
          position:absolute;

          width:220px;
          height:220px;

          background:#06b6d4;

          filter:blur(120px);

          opacity:0;

          top:-50px;
          right:-50px;

          transition:0.5s ease;
        }

        .college-card:hover .card-glow{
          opacity:0.25;
        }

        /* IMAGE */

        .image-box{
          position:relative;

          overflow:hidden;
        }

        .college-image{
          width:100%;
          height:260px;

          object-fit:cover;

          transition:0.6s ease;
        }

        .college-card:hover .college-image{
          transform:scale(1.08);
        }

        .image-overlay{
          position:absolute;

          inset:0;

          background:
            linear-gradient(
              to top,
              rgba(2,6,23,0.9),
              transparent
            );
        }

        /* RATING */

        .rating-badge{
          position:absolute;

          top:18px;
          right:18px;

          padding:10px 16px;

          border-radius:50px;

          background:
            rgba(255,255,255,0.12);

          backdrop-filter:blur(12px);

          color:white;

          font-weight:700;

          font-size:14px;

          border:
            1px solid rgba(255,255,255,0.12);
        }

        /* CONTENT */

        .content{
          padding:28px;
          color:white;
        }

        .college-name{
          font-size:1.5rem;

          font-weight:800;

          margin-bottom:10px;

          line-height:1.4;

          background:
            linear-gradient(
              90deg,
              #38bdf8,
              #8b5cf6
            );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .location{
          opacity:0.75;

          margin-bottom:22px;

          font-size:15px;
        }

        /* INFO GRID */

        .info-grid{
          display:grid;

          grid-template-columns:
            repeat(2,1fr);

          gap:15px;

          margin-bottom:20px;
        }

        .info-box{
          padding:16px;

          border-radius:18px;

          background:
            rgba(255,255,255,0.05);

          text-align:center;

          transition:0.4s ease;
        }

        .info-box:hover{
          transform:translateY(-4px);

          background:
            rgba(56,189,248,0.15);
        }

        .label{
          display:block;

          font-size:13px;

          opacity:0.7;

          margin-bottom:6px;
        }

        .value{
          font-size:18px;

          font-weight:700;
        }

        /* PACKAGE */

        .package-box{
          margin-bottom:22px;

          padding:16px;

          border-radius:18px;

          background:
            linear-gradient(
              90deg,
              rgba(59,130,246,0.15),
              rgba(139,92,246,0.15)
            );

          border:
            1px solid rgba(255,255,255,0.08);

          font-size:15px;
        }

        /* FACILITIES */

        .facility-wrapper{
          display:flex;

          flex-wrap:wrap;

          gap:10px;

          margin-bottom:25px;
        }

        .facility-tag{
          padding:8px 14px;

          border-radius:50px;

          font-size:13px;

          background:
            rgba(255,255,255,0.08);

          border:
            1px solid rgba(255,255,255,0.08);

          transition:0.3s ease;
        }

        .facility-tag:hover{
          background:
            rgba(236,72,153,0.2);

          transform:translateY(-2px);
        }

        /* BUTTONS */

        .button-group{
          display:flex;

          gap:14px;
        }

        .details-btn,
        .compare-btn{
          flex:1;

          text-align:center;

          padding:14px;

          border-radius:16px;

          font-weight:700;

          text-decoration:none;

          transition:0.4s ease;
        }

        .details-btn{
          background:
            linear-gradient(
              90deg,
              #06b6d4,
              #3b82f6
            );

          color:white;
        }

        .compare-btn{
          background:
            rgba(255,255,255,0.08);

          border:
            1px solid rgba(255,255,255,0.08);

          color:white;
        }

        .details-btn:hover,
        .compare-btn:hover{

          transform:
            translateY(-3px)
            scale(1.03);
        }

        .details-btn:hover{
          box-shadow:
            0 15px 35px rgba(59,130,246,0.4);
        }

        .compare-btn:hover{
          background:
            rgba(255,255,255,0.14);
        }

        /* MOBILE */

        @media(max-width:768px){

          .college-image{
            height:220px;
          }

          .content{
            padding:20px;
          }

          .college-name{
            font-size:1.2rem;
          }

          .button-group{
            flex-direction:column;
          }

        }

      `}</style>

    </div>

  );
};

export default CollegeCard;