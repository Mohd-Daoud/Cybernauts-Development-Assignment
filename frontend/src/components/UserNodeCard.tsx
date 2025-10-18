import React from "react";

interface UserNodeCardProps {
  username: string;
  age: number;
  popularityScore: number;
}

const UserNodeCard: React.FC<UserNodeCardProps> = ({ username, age, popularityScore }) => {
  return (
    <div style={{ border: "1px solid #333", padding: "8px", borderRadius: "4px" }}>
      <h4>{username}</h4>
      <p>Age: {age}</p>
      <p>Popularity: {popularityScore}</p>
    </div>
  );
};

export default UserNodeCard;
