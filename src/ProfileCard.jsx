import React from "react";

function ProfileCard({ name, age }) {
  // BUG 5: Accessing prop without null check
  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
      {/* <h2>{name.toUpperCase()}</h2> Will break if name is undefined */}
      <h2>{name ? name.toUpperCase() : "Unknown"}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

export default ProfileCard;
