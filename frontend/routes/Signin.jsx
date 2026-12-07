import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const nav1 = useRef();
  const nav2 = useRef();
  const nav3 = useRef();

  async function handleSignin() {
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:3000/api/v1/user/signin", {
        username: email,
        password,
      });
      console.log("SignIn Req is :- ", res);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("Signin failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        backgroundColor: "grey",
      }}
    >
      {/* Webpage div */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "45vh",
          width: "30vw",
          backgroundColor: "white",
          borderRadius: "10px",
        }}
      >
        {/* Card  */}
        <div
          style={{
            fontSize: "35px",
            fontWeight: "600",
            fontFamily: "Arial, sans-serif",
            marginTop: "20px",
          }}
        >
          Sign In
        </div>

        <p style={{ fontSize: "20px", color: "grey", marginTop: "5px" }}>
          Enter your credentials to access your account
        </p>

        <form>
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
                fontWeight: "500",
                marginBottom: "5px",
              }}
            >
              Email
            </label>
            <input
              ref={nav1}
              style={{
                padding: "8px",
                fontSize: "15px",
                border: "2px solid #ddd",
                borderRadius: "5px",
              }}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  nav2.current.focus();
                }
              }}
              value={email}
              type="email"
              placeholder="johndoe@example.com"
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
                fontWeight: "500",
                marginBottom: "5px",
              }}
            >
              Password
            </label>
            <input
              ref={nav2}
              style={{
                padding: "8px",
                fontSize: "15px",
                border: "2px solid #ddd",
                borderRadius: "5px",
              }}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  nav3.current.focus();
                }
              }}
              value={password}
              type="password"
            />
          </div>

          <button
            ref={nav3}
            disabled={loading}
            onClick={handleSignin}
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
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p
            style={{
              color: "black",
              fontWeight: "500",
            }}
          >
            Don't have an account?
            <Link
              to="/signup"
              style={{
                color: "black",
                textDecoration: "underline",
                marginLeft: "5px",
              }}
            >
              SignUp
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
export default Signin;
