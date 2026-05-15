import React from "react";
import { Link } from "react-router-dom";

const ProfileItem = ({ profile }) => {
  return (
    <div className="profile bg-light">
      <img src={profile?.user?.avatar} alt="" className="round-img" />
      <div>
        <h2>{profile?.user?.name}</h2>
        <p>{profile?.bio}</p>
        <Link to={`/profile/${profile?.user?._id}`} className="btn btn-primary">
          View Profile
        </Link>
      </div>
      <ul>
        {profile?.skills?.slice(0, 4).map((skill, index) => (
          <li key={index} className="text-primary">
            <i className="fas fa-check"></i>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProfileItem;
