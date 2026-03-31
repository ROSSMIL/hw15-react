import React, { useState, useCallback, useMemo } from "react";
import UserList from "./components/UserList";

const userList = [
  { id: 1, name: "Александр" },
  { id: 2, name: "Елена" },
  { id: 3, name: "Дмитрий" },
  { id: 4, name: "Мария" },
  { id: 5, name: "Олег" },
  { id: 6, name: "Анна" },
];

function App() {
  const [filter, setFilter] = useState("");

  const filterUsers = useCallback((allUsers, query) => {
    return allUsers.filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, []);

  const filteredUsers = useMemo(() => {
    return filterUsers(userList, filter);
  }, [filter, filterUsers]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Список пользователей</h1>

      <input
        type="text"
        placeholder="Поиск по имени..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          padding: "8px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
