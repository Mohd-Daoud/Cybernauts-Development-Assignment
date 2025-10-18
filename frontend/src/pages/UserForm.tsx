import React, { useState } from "react";
import { User } from "../services/graphService";

interface FormData {
  username: string;
  age: string;
  hobbies: string[];
}

interface UserFormProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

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

const UserForm: React.FC<UserFormProps> = ({ users, setUsers }) => {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    age: "",
    hobbies: [],
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(
    null
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleHobbyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(e.target.selectedOptions, (option) => option.value);
    setFormData((prev) => ({
      ...prev,
      hobbies: selectedOptions,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    // Validation
    if (!formData.username.trim()) {
      setMessage({ type: "error", text: "Username is required" });
      return;
    }

    if (!formData.age || parseInt(formData.age) < 1 || parseInt(formData.age) > 150) {
      setMessage({ type: "error", text: "Please enter a valid age" });
      return;
    }

    if (formData.hobbies.length === 0) {
      setMessage({ type: "error", text: "Please select at least one hobby" });
      return;
    }

    setLoading(true);

    try {
      console.log("Sending data:", {
        username: formData.username.trim(),
        age: parseInt(formData.age),
        hobbies: formData.hobbies,
      });

      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username.trim(),
          age: parseInt(formData.age),
          hobbies: formData.hobbies,
        }),
      });

      const responseData = await response.json();
      console.log("Response:", responseData);

      if (response.ok) {
        const newUser = responseData;
        setMessage({
          type: "success",
          text: `User "${newUser.username}" created successfully!`,
        });

        // Add new user to the list immediately
        setUsers([...users, newUser]);

        // Reset form
        setFormData({
          username: "",
          age: "",
          hobbies: [],
        });

        // Optional: Reload after 2 seconds to see updated graph
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        setMessage({
          type: "error",
          text: responseData.message || "Failed to create user",
        });
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage({
        type: "error",
        text: "Error creating user. Please check console for details.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      username: "",
      age: "",
      hobbies: [],
    });
    setMessage(null);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h3>Create New User</h3>

      {/* Message Display */}
      {message && (
        <div className={`notification ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Form Fields */}
      <div className="form-group">
        <div className="form-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter username"
            disabled={loading}
          />
        </div>

        <div className="form-field">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter age"
            min="1"
            max="150"
            disabled={loading}
          />
        </div>
      </div>

      <div className="form-group-full form-field form-field-hobbies">
        <label htmlFor="hobbies">Select Hobbies (multiple)</label>
        <select
          id="hobbies"
          name="hobbies"
          multiple
          value={formData.hobbies}
          onChange={handleHobbyChange}
          disabled={loading}
          style={{
            minHeight: "120px",
            padding: "10px",
            border: "2px solid rgba(102, 126, 234, 0.2)",
            borderRadius: "8px",
            fontFamily: "inherit",
            fontSize: "0.95rem",
          }}
        >
          {DEFAULT_HOBBIES.map((hobby) => (
            <option key={hobby} value={hobby}>
              {hobby}
            </option>
          ))}
        </select>
        <div className="helper-text-form">
          Hold Ctrl/Cmd to select multiple hobbies
        </div>
      </div>

      {/* Display Selected Hobbies */}
      {formData.hobbies.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <p style={{ fontSize: "0.9rem", color: "#1a1a2e", fontWeight: "600", marginBottom: "8px" }}>
            Selected Hobbies:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {formData.hobbies.map((hobby) => (
              <span
                key={hobby}
                style={{
                  background: "linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(245, 87, 108, 0.2))",
                  color: "#667eea",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                }}
              >
                {hobby}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="form-buttons">
        <button
          type="reset"
          className="btn-reset"
          onClick={handleReset}
          disabled={loading}
        >
          Reset
        </button>
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Creating..." : "Create User"}
        </button>
      </div>
    </form>
  );
};

export default UserForm;