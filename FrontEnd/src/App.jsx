import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Navbar from "./Layouts/Navbar";
import Sidebar from "./Layouts/Sidebar";
import DroneFlying from "./Pages/DroneFlying";
import Dashboard from "./Pages/Dashboard";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 ml-3">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/drone" element={<DroneFlying />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
