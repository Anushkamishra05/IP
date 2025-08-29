import React, { useState } from "react";

function IpForm({ setIpData }) {
  const [ip, setIp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Using ipapi.co free API
      const response = await fetch(`https://ipapi.co/${ip}/json/`);
      const data = await response.json();
      setIpData(data);
    } catch (error) {
      console.error("Error fetching IP data:", error);
      alert("Failed to fetch IP data. Try again!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter IP address"
        value={ip}
        onChange={(e) => setIp(e.target.value)}
      />
      <button type="submit">Check IP</button>
    </form>
  );
}

export default IpForm;
