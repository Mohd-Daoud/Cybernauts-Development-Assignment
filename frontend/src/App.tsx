import React, { useEffect, useState } from "react";

// API Service
import { fetchGraph, User, Friendship } from "./services/graphService";

// Components
import Sidebar from "./components/Sidebar";
import UserForm from "./pages/UserForm";
import GraphPage from "./pages/GraphPage";

import "./App.css";

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [friendships, setFriendships] = useState<Friendship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchGraph().then((data) => {
      setUsers(data.users);
      setFriendships(data.friendships);
      setLoading(false);
    });
  }, []);

  // Dynamically extract all unique hobbies for sidebar
  const allHobbies: string[] = Array.from(
    new Set(users.flatMap((user) => user.hobbies))
  );

  if (loading)
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );

  return (
    <div className="App">
      {/* LEFT SIDEBAR - Hobbies & Users */}
      <Sidebar
        users={users}
        setUsers={setUsers}
        allHobbies={allHobbies}
      />

      {/* RIGHT SIDE - Form & Graph */}
      <div className="content-area">
        <div className="content-wrapper">
          <UserForm users={users} setUsers={setUsers} />
          <GraphPage users={users} friendships={friendships} />
        </div>
      </div>
    </div>
  );
};

export default App;