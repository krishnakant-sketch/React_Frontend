import React from "react";
import "../CSS/Settings.css";
import { Link } from "react-router-dom";

function Settings() {

  return (
    <div className="settings-container">
      <h3>Settings</h3>
      <h4>Manage your application settings here.</h4>
      
      <nav>
            <Link to="/dashboard">Dashboard</Link> 
        </nav>
    </div>
  );
}

export default Settings;
