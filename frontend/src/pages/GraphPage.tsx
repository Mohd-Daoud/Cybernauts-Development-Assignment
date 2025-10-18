import React, { useCallback, useMemo } from "react";
import ReactFlow, { Node, Edge, Connection } from "reactflow";
import { User, Friendship, linkUsers, fetchGraph } from "../services/graphService";
import HighScoreNode from "../components/HighScoreNode";
import LowScoreNode from "../components/LowScoreNode";

// Properly define nodeTypes for React Flow
const nodeTypes = {
  HighScoreNode,
  LowScoreNode,
};

export interface GraphPageProps {
  users: User[];
  friendships: Friendship[];
}

// Function for node color if you want to keep it for any 'default' styles
const nodeColor = (popularity: number): string => {
  if (popularity > 4) return "#1976d2";
  if (popularity > 2) return "#64b5f6";
  return "#b3e5fc";
};

const getNodeType = (user: User) => (user.popularityScore > 5 ? "HighScoreNode" : "LowScoreNode");

const GraphPage: React.FC<GraphPageProps> = ({ users, friendships }) => {
  // Generate nodes array with correct custom type and animated transition
  const nodes: Node[] = useMemo(
    () =>
      users.map((user, idx) => ({
        id: user.id,
        type: getNodeType(user),
        data: { user },
        position: { x: 100 + idx * 200, y: 100 }
      })),
    [users]
  );

  const edges: Edge[] = useMemo(
    () =>
      friendships.map((friendship) => ({
        id: `e${friendship.userA}-${friendship.userB}`,
        source: friendship.userA,
        target: friendship.userB,
        animated: true,
        style: { stroke: "#0d47a1", strokeWidth: 2 },
      })),
    [friendships]
  );

  // On connect: call backend API to link users and refresh data
  const onConnect = useCallback(async (connection: Connection) => {
    if (!connection.source || !connection.target) return;
    await linkUsers(connection.source, connection.target);
    // Optionally refresh whole graph, or update state via props/context here
    // Example (pseudo): refreshGraph();
  }, []);

  return (
    <div style={{ width: "100%", height: "500px" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      />
    </div>
  );
};

export default GraphPage;
