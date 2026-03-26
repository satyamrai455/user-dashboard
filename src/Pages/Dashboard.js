import { useEffect, useState } from "react";
import UserTable from "../components/UserTable";
import SearchBar from "../components/SearchBar";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // API call
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // Search
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  // Sort
  const sortedUsers = [...filteredUsers].sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  return (
  <div className="container">
  <h2>User Directory Dashboard</h2>

  <div className="search-container">
    <SearchBar setSearch={setSearch} />

    <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
      Sort Name ({sortOrder})
    </button>
  </div>

  <UserTable users={sortedUsers} />
</div>
  );
}

export default Dashboard;