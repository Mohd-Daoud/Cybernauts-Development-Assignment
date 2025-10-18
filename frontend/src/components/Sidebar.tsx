import React, { useState } from "react";
import { User } from "../services/graphService";

interface SidebarProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  allHobbies: string[];
}

// Default hobbies list
const DEFAULT_HOBBIES = [
  "Reading",
  "Coding",
  "Gaming",
  "Music",
  "Art",
  "Sports",
  "Cooking",
  "Photography",
  "Writing",
  "Dancing",
  "Painting",
  "Hiking",
];

const Sidebar: React.FC<SidebarProps> = ({ users, setUsers, allHobbies }) => {
  const [hobbySearch, setHobbySearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Combine default hobbies with any from backend
  const combinedHobbies = Array.from(
    new Set([...DEFAULT_HOBBIES, ...allHobbies])
  ).sort();

  // Filter hobbies based on search
  const filteredHobbies = combinedHobbies.filter((hobby) =>
    hobby.toLowerCase().includes(hobbySearch.toLowerCase())
  );

  // Filter users based on search
  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleDeleteUser = (userId: string) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setLoading(true);
      fetch(`http://localhost:8080/api/users/${userId}`, { method: "DELETE" })
        .then((response) => {
          if (response.ok) {
            setUsers(users.filter((u) => u.id !== userId));
            alert("User deleted successfully!");
          } else {
            alert("Error deleting user: " + response.statusText);
          }
        })
        .catch((err) => {
          console.error("Delete error:", err);
          alert("Error deleting user: " + err);
        })
        .finally(() => setLoading(false));
    }
  };

  const handleEditUser = (user: User) => {
    const editData = `Username: ${user.username}\nAge: ${user.age}\nHobbies: ${user.hobbies.join(", ")}`;
    alert(`Edit User:\n\n${editData}\n\n(Full edit feature coming soon)`);
  };

  const handleDragStart = (e: React.DragEvent, hobby: string) => {
    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setData("hobby", hobby);
  };

  return (
    <div className="sidebar">
      {/* ========== HOBBIES SECTION ========== */}
      <div className="hobbies-section">
        <h2>Available Hobbies</h2>

        <input
          type="text"
          className="hobby-search"
          placeholder="Search hobbies..."
          value={hobbySearch}
          onChange={(e) => setHobbySearch(e.target.value)}
        />

        <div className="hobbies-list">
          {filteredHobbies.length > 0 ? (
            filteredHobbies.map((hobby) => (
              <div
                key={hobby}
                className="hobby-item"
                draggable
                onDragStart={(e) => handleDragStart(e, hobby)}
              >
                {hobby}
              </div>
            ))
          ) : (
            <p style={{ color: "#999", fontSize: "0.9rem" }}>
              No hobbies found
            </p>
          )}
        </div>
      </div>

      {/* ========== USERS SECTION ========== */}
      <div className="users-section">
        <h2>Users</h2>

        <input
          type="text"
          className="user-search"
          placeholder="Search users..."
          value={userSearch}
          onChange={(e) => setUserSearch(e.target.value)}
        />

        <div className="users-list">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div key={user.id} className="user-card">
                {/* User Header with Name and Buttons */}
                <div className="user-card-header">
                  <h4 className="user-card-name">{user.username}</h4>
                  <div className="user-card-buttons">
                    <button
                      className="btn-edit"
                      onClick={() => handleEditUser(user)}
                      type="button"
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteUser(user.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* User Details */}
                <div className="user-card-info">
                  {/* Age */}
                  <div className="user-card-age">
                    Age: <strong>{user.age}</strong>
                  </div>

                  {/* Hobbies */}
                  <div className="user-card-hobbies">
                    Hobbies:{" "}
                    {user.hobbies.length > 0 ? (
                      user.hobbies.map((hobby) => (
                        <span key={hobby} className="hobby-tag">
                          {hobby}
                        </span>
                      ))
                    ) : (
                      <span style={{ color: "#999" }}>None</span>
                    )}
                  </div>

                  {/* Popularity Score */}
                  <div className="user-card-popularity">
                    Popularity: {user.popularityScore.toFixed(1)}
                  </div>

                  {/* Friends */}
                  {user.friends && user.friends.length > 0 && (
                    <div className="user-card-friends">
                      Friends: {user.friends.length}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: "#999", fontSize: "0.9rem" }}>
              No users found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;