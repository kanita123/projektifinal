import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ProfileTop } from "./ProfileTop";
import { ProfileAbout } from "./ProfileAbout";
import { useDispatch, useSelector } from "react-redux";
import { getProfileById } from "../../slices/profileSlice";
import Spinner from "../layout/Spinner";
import { ProfileExperience } from "./ProfileExperience";

const Profile = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { profile, loading } = useSelector((state) => state.profile);

  useEffect(() => {
    if (id) {
      dispatch(getProfileById(id));
    }
  }, [dispatch, id]);
  if (loading) {
    return <Spinner />;
  }

  if (!profile) {
    return (
      <div>
        <section className="container">
          <Link to="/profiles" className="btn btn-light">
            Back To Profiles
          </Link>
          <h4>No profile found...</h4>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="container">
        <Link to="/profiles" className="btn btn-light">
          Back To Profiles
        </Link>

        <div className="profile-grid my-1">
          <ProfileTop profile={profile} />
          <ProfileAbout profile={profile} />
          <div className="profile-exp bg-white p-2">
            <h2 className="text-primary"> Experience</h2>
            <ProfileExperience profile={profile} />
          </div>

        
        </div>
      </section>
    </div>
  );
};

export default Profile;
