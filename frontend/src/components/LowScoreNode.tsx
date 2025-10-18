import React from "react";
import { Handle, Position } from "reactflow";

const LowScoreNode = ({ data, selected }: any) => (
  <div
    style={{
      background: "linear-gradient(90deg, #e0eafc 0%, #cfdef3 100%)",
      color: "#273c75",
      borderRadius: 16,
      padding: 16,
      border: selected ? "2px solid #0097e6" : "1px solid #b2bec3",
      minWidth: 120,
      minHeight: 72,
      boxShadow: selected ? "0 0 10px #00b894" : "0 0 2px #888",
      opacity: 0.92,
      transition: "all 0.6s cubic-bezier(.23,1.22,.32,1)",
    }}
  >
    <Handle type="target" position={Position.Left} />
    <div style={{ fontWeight: 500, fontSize: 18 }}>{data.user.username}</div>
    <div>Age: {data.user.age}</div>
    <div>
      <b>⭐ {data.user.popularityScore}</b> (Low Score)
    </div>
    <Handle type="source" position={Position.Right} />
  </div>
);

export default LowScoreNode;
