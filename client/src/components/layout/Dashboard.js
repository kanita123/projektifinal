import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAlert } from "../../slices/alertSlice";
import {
  deleteProfile,
  getCurrentProfile,
  deleteExperience,
} from "../../slices/profileSlice";
import Spinner from "../layout/Spinner";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth);
  const profileState = useSelector((state) => state.profile);

  const { user } = auth;
  const { profile, loading } = profileState;

  useEffect(() => {
    dispatch(getCurrentProfile());
  }, [dispatch, auth]);

  if (loading) {
    return <Spinner />;
  }

  const onDelete = (id) => {
    const success = dispatch(deleteExperience(id));
    if (success) {
      dispatch(setAlert("Experience deleted", "success"));
    }
  };

  const deleteAccount = async () => {
    try {
      await dispatch(deleteProfile()).unwrap();
      navigate("/");
    } catch (error) {
      console.error("Account deletion failed:", error);
    }
  };

  return (
    <div>
      <section className="container">
        <h1 className="large text-primary">Dashboard</h1>
        <p className="lead">
          <i className="fas fa-user"></i> Welcome {user?.name}
        </p>

        {profile ? (
          <>
            <div className="dash-buttons">
              <Link to="/edit-profile" className="btn btn-light">
                <i className="fas fa-user-circle text-primary"></i> Edit Profile
              </Link>
              <Link to="/add-experience" className="btn btn-light">
                <i className="fab fa-black-tie text-primary"></i> Add Experience
              </Link>
              <Link to="/add-education" className="btn btn-light">
                <i className="fas fa-graduation-cap text-primary"></i> Add
                Education
              </Link>
            </div>

            {/* You can now render dynamic experiences */}
            <h2 className="my-2">Experience Credentials</h2>
            {profile.experience?.length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Company</th>
                    <th className="hide-sm">Title</th>
                    <th className="hide-sm">Years</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {profile.experience.map((exp) => (
                    <tr key={exp._id}>
                      <td>{exp.company}</td>
                      <td className="hide-sm">{exp.title}</td>
                      <td className="hide-sm">
                        {new Date(exp.from).toLocaleDateString()} -{" "}
                        {exp.to ? new Date(exp.to).toLocaleDateString() : "Now"}
                      </td>
                      <td>
                        <button
                          onClick={() => onDelete(exp._id)}
                          className="btn btn-danger"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No experience credentials found</p>
            )}

            {/* Education table (same idea) */}
          </>
        ) : (
          <div>
            <p>You have not yet set up a profile. Please add some info.</p>
            <Link to="/create-profile" className="btn btn-primary my-1">
              Create Profile
            </Link>
          </div>
        )}

        <div className="my-2">
          <button className="btn btn-danger" onClick={() => deleteAccount()}>
            <i className="fas fa-user-minus"></i>
            Delete My Account
          </button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
