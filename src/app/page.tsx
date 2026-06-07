"use client";
import { useEffect, useState } from "react";

interface User {
  name: string;
  id: string;
  email: string;
  age: number;
  gender: string;
  degree: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[] | null>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/user");
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        } else {
          console.error("Failed to fetch users");
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <main className="p-10 w-full">
      <h1 className="text-3xl font-bold mb-4">User List</h1>
      <div className="flex gap-4 flex-wrap">
        {users && users.length > 0 ? (
          users.map((user) => (
            <div className="border-2 min-w-80 p-2 rounded-md" key={user.id}>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>ID:</strong> {user.id}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Age:</strong> {user.age}</p>
              <p><strong>Gender:</strong> {user.gender}</p>
              <p><strong>Degree:</strong> {user.degree}</p>
            </div>
          ))
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </main>
  );
}
