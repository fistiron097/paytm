import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  // Logged-in user's information
  const [user, setUser] = useState(null);

  // Logged-in user's balance
  const [balance, setBalance] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search users
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]); // array of object from backend

  const navigate = useNavigate();

  // Search users from backend
  async function SearchUser(value) {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/v1/user/bulk?filter=${value}`,
      );

      console.log("Search response:", res.data);

      // Backend returns { user: [...] }
      setUsers(res.data.user);
    } catch (err) {
      console.log(err);
    }
  }

  // Fetch logged-in user's balance
  useEffect(() => {
    async function fetchBalance() {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/account/balance",
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          },
        );

        console.log("Balance response:", res.data);

        setUser(res.data.user);
        setBalance(res.data.balance);
      } catch (err) {
        setError("Couldn't load balance");
      } finally {
        setLoading(false);
      }
    }

    fetchBalance();
  }, []);

  // Load users when dashboard opens
  useEffect(() => {
    SearchUser("");
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f8fa",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* ================= HEADER ================= */}

      <div
        style={{
          backgroundColor: "white",
          borderBottom: "1px solid #e5e7eb",
          padding: "20px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: "26px",
            fontWeight: "800",
            color: "#111827",
          }}
        >
          Payments App
        </div>

        <div
          style={{
            fontSize: "16px",
            fontWeight: "600",
            color: "#374151",
          }}
        >
          Hello, {user?.firstName || "User"} 👋
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "40px 20px",
        }}
      >
        {/* ================= BALANCE CARD ================= */}

        <div
          style={{
            backgroundColor: "#111827",
            color: "white",
            borderRadius: "18px",
            padding: "28px",
            marginBottom: "35px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: "#9ca3af",
              marginBottom: "10px",
            }}
          >
            Available Balance
          </div>

          <div
            style={{
              fontSize: "36px",
              fontWeight: "800",
            }}
          >
            {loading ? "Loading..." : error ? error : `$${balance?.toFixed(2)}`}
          </div>
        </div>

        {/* ================= USERS SECTION ================= */}

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "18px",
            padding: "25px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
          }}
        >
          {/* Heading */}

          <div
            style={{
              marginBottom: "20px",
            }}
          >
            <h2
              style={{
                margin: "0",
                fontSize: "24px",
                color: "#111827",
              }}
            >
              Send Money
            </h2>

            <p
              style={{
                marginTop: "6px",
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              Search for a user to send money
            </p>
          </div>

          {/* ================= SEARCH BAR ================= */}

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              SearchUser(e.target.value);
            }}
            type="search"
            placeholder="Search users..."
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px 16px",
              fontSize: "15px",
              border: "1px solid #d1d5db",
              borderRadius: "12px",
              outline: "none",
              marginBottom: "25px",
              backgroundColor: "#f9fafb",
            }}
          />

          {/* ================= USER LIST ================= */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {users.slice(0, 3).map((searchedUser) => (
              <div
                key={searchedUser._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  border: "1px solid #e5e7eb",
                  borderRadius: "14px",
                  backgroundColor: "#ffffff",
                }}
              >
                {/* User information */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  {/* Avatar */}

                  <div
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "50%",
                      backgroundColor: "#111827",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "17px",
                      fontWeight: "700",
                    }}
                  >
                    {searchedUser.firstName?.charAt(0).toUpperCase()}
                  </div>

                  {/* Name */}

                  <div>
                    <div
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      {searchedUser.firstName} {searchedUser.lastName}
                    </div>

                    <div
                      style={{
                        fontSize: "13px",
                        color: "#6b7280",
                        marginTop: "3px",
                      }}
                    >
                      {searchedUser.username}
                    </div>
                  </div>
                </div>

                {/* Send button */}

                <button
                  style={{
                    backgroundColor: "#111827",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "9px",
                    fontSize: "14px",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    navigate(`/transfer?id=${searchedUser._id}`);
                  }}
                >
                  Send Money
                </button>
              </div>
            ))}

            {/* No users */}

            {users.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "30px",
                  color: "#6b7280",
                  fontSize: "14px",
                }}
              >
                No users found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
