import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "../routes/Signup";
import Signin from "../routes/Signin";
import Dashboard from "../routes/Dashboard";
import Transfer from "../routes/Transfer";

// BrowseRouter actually creates an navigation enironment inside this manage my routers, connect ourselves to the browsers
// Routes is basically the container for your routes definitions
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" />} />
        <Route path="/signup" element={<Signup />}></Route>
        <Route path="/signin" element={<Signin />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/transfer" element={<Transfer />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
