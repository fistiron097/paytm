import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

function Transfer() {
  const [amt, setAmt] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [searchParams] = useSearchParams();

  const receiverId = searchParams.get("id");

  // Fetch receiver details
  useEffect(() => {
    async function fetchReceiver() {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/v1/user/${receiverId}`,
        );

        setReceiverName(res.data.user.firstName);
      } catch (error) {
        console.log("Error fetching receiver:", error);
      }
    }

    if (receiverId) {
      fetchReceiver();
    }
  }, [receiverId]);

  // Handle transfer
  async function handleTransfer(e) {
    e.preventDefault();

    if (!receiverId || !amt || Number(amt) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:3000/api/v1/account/transfer",
        {
          amount: Number(amt),
          to: receiverId,
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );

      alert("Transfer successful!");
      console.log(res.data);
      setAmt("");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Transfer failed");
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          width: "500px",
          backgroundColor: "white",
          padding: "40px",
          boxSizing: "border-box",
          borderRadius: "10px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
          Send Money
        </h1>

        <div style={{ marginBottom: "20px" }}>
          <h2>{receiverName || "Loading..."}</h2>
        </div>

        <form onSubmit={handleTransfer}>
          <div style={{ fontSize: "20px", fontWeight: "bold" }}>
            Amount (in Rs)
          </div>

          <input
            type="number"
            value={amt}
            placeholder="Enter amount"
            onChange={(e) => setAmt(e.target.value)}
            style={{
              width: "100%",
              height: "60px",
              boxSizing: "border-box",
              padding: "15px",
              fontSize: "20px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              marginTop: "10px",
              marginBottom: "25px",
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              height: "60px",
              backgroundColor: "#22c55e",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Initiate Transfer
          </button>
        </form>
      </div>
    </div>
  );
}

export default Transfer;
