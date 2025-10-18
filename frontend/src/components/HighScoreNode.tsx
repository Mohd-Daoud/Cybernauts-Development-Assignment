import React from "react";
import { Handle, Position } from "reactflow";

const HighScoreNode = ({ data, selected }: any) => (
  <div
    style={{
      background: "linear-gradient(90deg, #38ef7d 0%, #11998e 100%)",
      color: "#fff",
      borderRadius: 16,
      padding: 16,
      border: selected ? "3px solid #FFD700" : "1px solid #11998e",
      minWidth: 120,
      minHeight: 72,
      boxShadow: selected ? "0 0 16px #FFD700" : "0 0 2px #888",
      transition: "all 0.6s cubic-bezier(.23,1.22,.32,1)",
    }}
  >
    <Handle type="target" position={Position.Left} />
    <div style={{ fontWeight: 700, fontSize: 20 }}>{data.user.username}</div>
    <div>Age: {data.user.age}</div>
    <div>
      <b>⭐ {data.user.popularityScore}</b> (High Score)
    </div>
    <Handle type="source" position={Position.Right} />
  </div>
);

export default HighScoreNode;
