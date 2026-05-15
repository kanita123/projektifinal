import React from "react";

export const ProfileExperience = ({ profile }) => {
  const { experience } = profile;
  return (
    <div className="profile-exp bg-white p-2">
      <h2 className="text-primary">Experience</h2>
      <div>
        {experience.map((exp) => (
        <div key={exp._id}>
        <h3 className="text-dark">{exp.title}</h3>
        <p>{exp.from} - {exp.to ? exp.to : "Current"}</p>
        <p>
          <strong>Position: </strong>{exp.position}
        </p>
        <p>
            <strong>Description: </strong>{exp.description}
          </p>
        </div>
        ))}
      </div>
     
    </div>
  );
};
