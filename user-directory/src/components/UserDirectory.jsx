import { useState } from "react";

function UserDirectory() {
  const User_URL = "https://jsonplaceholder.typicode.com/users";
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(ture);
  const [refresh, setRefresh] = useState(0);
  return (
    <div className="pagebody">
      <header>
        <div className="headerbody">
          <h1>User Directory</h1>
          <p className="subtitle">
            Week 3, lab 2 practice... <code>useEffect</code>
          </p>
        </div>
        <div className="button">
          <button
            type="button"
            className="btn"
            onClick={(prev) => setRefresh(prev + 1)}
            disabled={loading}
            title="ref-ech user"
          >
            {loading ? "Refreshing...." : "Refresh"}
            {loading && <p className="para">Loading Users...</p>}
          </button>
        </div>
      </header>
    </div>
  );
}

export default UserDirectory;
