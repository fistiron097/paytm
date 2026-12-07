import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const nav2 = useRef();
  const nav3 = useRef();
  const nav4 = useRef();
  const nav5 = useRef();
  const nav6 = useRef();

  async function handleSignUp() {
    setLoading(true); // Signup req started
    setError(""); // Forget whatever error we had before.
    try {
      const res = await axios.post("http://localhost:3000/api/v1/user/signup", {
        firstName,
        lastName,
        username: email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false); // if we not apply this then our button will infinite stuck on Signingup...
    }
  }

  return (
    <div
      style={{
        backgroundColor: "gray",
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          height: "62vh",
          width: "22vw",
          borderRadius: "10px",
          padding: "20px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontSize: "30px",
            fontWeight: "550",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <b>Sign Up</b>

          <p
            style={{
              textAlign: "center",
              fontSize: "18px",
              color: "grey",
              marginTop: "10px",
            }}
          >
            Enter your information to create an account
          </p>
        </div>
        <form
          style={{
            marginTop: "30px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: "20px",
            }}
          >
            <label
              style={{
                fontSize: "15px",
                fontWeight: "550",
                marginBottom: "10px",
              }}
            >
              First Name
            </label>

            <input
              type="text"
              placeholder="John"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  nav2.current.focus();
                }
              }}
              style={{
                padding: "8px",
                fontSize: "15px",
                border: "2px solid #ddd",
                borderRadius: "5px",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: "20px",
            }}
          >
            <label
              style={{
                fontSize: "15px",
                fontWeight: "550",
                marginBottom: "10px",
              }}
            >
              Last Name
            </label>

            <input
              ref={nav2}
              type="text"
              placeholder="Doe"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  nav3.current.focus();
                }
              }}
              style={{
                padding: "8px",
                fontSize: "15px",
                border: "2px solid #ddd",
                borderRadius: "6px",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: "20px",
            }}
          >
            <label
              style={{
                fontSize: "15px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              Email
            </label>

            <input
              ref={nav3}
              type="email"
              placeholder="johndoe@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  nav4.current.focus();
                }
              }}
              style={{
                padding: "8px",
                fontSize: "15px",
                border: "2px solid #ddd",
                borderRadius: "10px",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginBottom: "20px",
            }}
          >
            <label
              style={{
                fontSize: "15px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              Password
            </label>

            <input
              ref={nav4}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  nav5.current.focus();
                }
              }}
              style={{
                padding: "8px",
                fontSize: "15px",
                border: "2px solid #ddd",
                borderRadius: "10px",
              }}
            />
          </div>
        </form>
        {/* If there is an error, show this <p>. If there isn't an error, show nothing. */}
        {/* && means condition && something - condition && something */}
        {error && (
          <p
            style={{ color: "red", textAlign: "center", marginBottom: "10px" }}
          >
            {error}
          </p>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <button
            ref={nav5}
            onClick={handleSignUp}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                nav6.current.focus();
              }
            }}
            disabled={loading}
            style={{
              height: "50px",
              width: "280px",
              borderRadius: "10px",
              border: "2px solid #ddd",
              backgroundColor: "black",
              color: "white ",
              fontWeight: "530",
            }}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <p
            style={{
              color: "black",
              fontWeight: "500",
            }}
          >
            Already have an account?
            <Link
              to="/signin"
              style={{
                color: "blue",
                textDecoration: "underline",
                marginLeft: "5px",
              }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
