import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import UserTable from "../components/UserTable";
import SearchBar from "../components/SearchBar";
import SortControls from "../components/SortControls";
import SkeletonLoader from "../components/SkeletonLoader";
function Dashboard() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ field: "", order: "asc" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch users
  useEffect(() => {
    setLoading(true);
    fetchUsers()
      .then(data => {
        setUsers(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load users");
        setLoading(false);
      });
  }, []);

  // Helper function (moved OUTSIDE useEffect)
  const getValue = (obj, field) => {
    if (field === "company") return obj.company?.name?.toLowerCase() || "";
    return obj[field]?.toLowerCase() || "";
  };

  // Search + Sort
  useEffect(() => {
    let data = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );

    if (sort.field) {
      data.sort((a, b) => {
        const valA = getValue(a, sort.field);
        const valB = getValue(b, sort.field);

        return sort.order === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      });
    }

    setFiltered(data);
  }, [search, sort, users]);

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">User Directory Dashboard</h2>

        <SearchBar setSearch={setSearch} />
        <SortControls setSort={setSort} />

       

        {loading && <SkeletonLoader />}

        {error && <p className="empty">{error}</p>}

        {!loading && filtered.length === 0 && (
          <p className="empty">No users found</p>
        )}

        {!loading && filtered.length > 0 && (
          <UserTable users={filtered} />
        )}
      </div>
    </div>
  );
}

export default Dashboard;