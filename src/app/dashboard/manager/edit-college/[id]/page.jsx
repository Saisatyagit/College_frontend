"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";
import Navbar from "../../../../../../components/Navbar";
import api from "../../../../../../services/api";



const EditCollegePage = () => {

  const params = useParams();

  const router = useRouter();

  const { id } = params;

  const [loading, setLoading] =
    useState(false);

  const [college, setCollege] =
    useState({
      name: "",
      city: "",
      state: "",
      location: "",
      description: "",
      totalFees: "",
      rating: "",
      image: "",
    });

  // FETCH COLLEGE
  useEffect(() => {

    if (id) {
      fetchCollege();
    }

  }, [id]);

  const fetchCollege = async () => {

    try {

      const { data } =
        await api.get(
          `/colleges/${id}`
        );

      const c = data.college;

      setCollege({
        name: c.name || "",
        city: c.city || "",
        state: c.state || "",
        location:
          c.location || "",
        description:
          c.description || "",
        totalFees:
          c.totalFees || "",
        rating:
          c.rating || "",
        image:
          c.images?.[0] || "",
      });

    } catch (error) {

      console.log(error);

    }

  };

  // HANDLE CHANGE
  const handleChange = (e) => {

    setCollege({
      ...college,
      [e.target.name]:
        e.target.value,
    });

  };

  // UPDATE COLLEGE
  const handleSubmit = async (
    e
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const token =
        localStorage.getItem(
          "token"
        );

      const updatedData = {
        ...college,
        images: [
          college.image
        ],
      };

      const { data } =
        await api.put(
          `/colleges/${id}`,
          updatedData,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      alert(data.message);

      setLoading(false);

      router.push(
        "/dashboard/manager"
      );

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data
          ?.message
      );

      setLoading(false);

    }

  };

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-md-8">

            <div className="card shadow">

              <div className="card-body p-5">

                <h2 className="fw-bold mb-4">
                  Edit College
                </h2>

                <form
                  onSubmit={
                    handleSubmit
                  }
                >

                  {/* NAME */}
                  <div className="mb-3">

                    <label className="form-label">
                      College Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={
                        college.name
                      }
                      onChange={
                        handleChange
                      }
                    />

                  </div>

                  {/* LOCATION */}
                  <div className="row">

                    <div className="col-md-4 mb-3">

                      <label className="form-label">
                        City
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={
                          college.city
                        }
                        onChange={
                          handleChange
                        }
                      />

                    </div>

                    <div className="col-md-4 mb-3">

                      <label className="form-label">
                        State
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="state"
                        value={
                          college.state
                        }
                        onChange={
                          handleChange
                        }
                      />

                    </div>

                    <div className="col-md-4 mb-3">

                      <label className="form-label">
                        Location
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        value={
                          college.location
                        }
                        onChange={
                          handleChange
                        }
                      />

                    </div>

                  </div>

                  {/* FEES + RATING */}
                  <div className="row">

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Total Fees
                      </label>

                      <input
                        type="number"
                        className="form-control"
                        name="totalFees"
                        value={
                          college.totalFees
                        }
                        onChange={
                          handleChange
                        }
                      />

                    </div>

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Rating
                      </label>

                      <input
                        type="number"
                        step="0.1"
                        className="form-control"
                        name="rating"
                        value={
                          college.rating
                        }
                        onChange={
                          handleChange
                        }
                      />

                    </div>

                  </div>

                  {/* IMAGE */}
                  <div className="mb-3">

                    <label className="form-label">
                      Image URL
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="image"
                      value={
                        college.image
                      }
                      onChange={
                        handleChange
                      }
                    />

                  </div>

                  {/* DESCRIPTION */}
                  <div className="mb-4">

                    <label className="form-label">
                      Description
                    </label>

                    <textarea
                      rows="5"
                      className="form-control"
                      name="description"
                      value={
                        college.description
                      }
                      onChange={
                        handleChange
                      }
                    ></textarea>

                  </div>

                  {/* BUTTON */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={
                      loading
                    }
                  >

                    {loading
                      ? "Updating..."
                      : "Update College"}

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

export default EditCollegePage;