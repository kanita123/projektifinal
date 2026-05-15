import React from "react";

export const ProfileAbout = ({ profile }) => {
  const { bio, skills } = profile;
  return (
    <div className="profile-about bg-light p-2">
      <h2 className="text-primary">{bio}</h2>
   
      <div className="line"></div>
      <h2 className="text-primary">Skill Set</h2>
      <div className="skills">
      {skills.map((skill, index) => (
        <div key={index} className="p-1">
          <i className="fa fa-check"></i> {skill}
        </div>
      ))}
      </div>
    </div>
  );
};
