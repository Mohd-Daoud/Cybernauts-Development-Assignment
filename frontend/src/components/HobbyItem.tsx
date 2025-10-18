import React from "react";

interface HobbyItemProps {
  hobby: string;
}

const HobbyItem: React.FC<HobbyItemProps> = ({ hobby }) => {
  return (
    <div style={{ padding: "5px", border: "1px solid gray", margin: "5px", borderRadius: "4px", cursor: "grab" }}>
      {hobby}
    </div>
  );
};

export default HobbyItem; 
