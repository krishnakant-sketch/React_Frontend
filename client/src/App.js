import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Register from "./Register";

import Profile from "./Components/Profile";
import About from "./Components/About";
import Settings from "./Components/Settings";
import "./App.css";

function App() {
  return (
    <div className="App">
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} /> 
        <Route path="/dashboard" element={<Dashboard/>} />   
        {/* <Route path="/home" element={<Home />} /> */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/settings" element={<Settings />} />
        
      </Routes>
    </Router>
    </div>
  );
}

export default App;
