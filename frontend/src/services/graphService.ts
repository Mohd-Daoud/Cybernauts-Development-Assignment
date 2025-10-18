import axios from "axios";
axios.defaults.baseURL = "http://localhost:8080/api";

// Graph DTO types
export interface User {
  id: string;
  username: string;
  age: number;
  hobbies: string[];
  friends: string[];
  createdAt: string;
  popularityScore: number;
}
export interface Friendship {
  userA: string;
  userB: string;
}
export interface GraphDTO {
  users: User[];
  friendships: Friendship[];
}

// Fetch full graph (users + friendships)
export async function fetchGraph(): Promise<GraphDTO> {
  const res = await axios.get("/graph");
  
  return res.data;
}
// Create, edit, delete users
export async function createUser(user: Omit<User, "id" | "friends" | "popularityScore" | "createdAt">) {
  return axios.post("/usersUpdate", user);
}
export async function updateUser(id: string, user: Partial<User>) {
  return axios.put(`/usersUpdate/${id}`, user);
}
export async function deleteUser(id: string) {
  return axios.delete(`/usersDelete/${id}`);
}
// Link and unlink friendships
export async function linkUsers(userId: string, friendId: string) {
  return axios.post(`/users/${userId}/link?friendId=${friendId}`);
}
export async function unlinkUsers(userId: string, friendId: string) {
  return axios.delete(`/users/${userId}/unlink?friendId=${friendId}`);
}

// --- FIXED addHobbyToUser ---
// You must call fetchUser before, as hobby addition requires all user fields sent
export async function fetchUser(userId: string): Promise<User> {
  const res = await axios.get(`/usersUpdate/${userId}`);
  return res.data;
}

export async function addHobbyToUser(userId: string, hobby: string) {
  // fetch the current user - you always need latest state!
  const user = await fetchUser(userId);
  // Add hobby if not already present:
  const updatedHobbies = user.hobbies.includes(hobby)
    ? user.hobbies
    : [...user.hobbies, hobby];

  // Send ALL required fields for backend update:
  const updatedUser: User = {
    ...user,
    hobbies: updatedHobbies,
  };

  // Only ONE PUT with the full user object in the body!
  return axios.put(`/usersUpdate/${userId}`, updatedUser);
}
