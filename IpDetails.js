import React from "react";

function IpDetails({ ipData }) {
  return (
    <div className="ip-details">
      <h2>IP Details</h2>
      <p><strong>IP:</strong> {ipData.ip}</p>
      <p><strong>City:</strong> {ipData.city}</p>
      <p><strong>Region:</strong> {ipData.region}</p>
      <p><strong>Country:</strong> {ipData.country_name}</p>
      <p><strong>ISP:</strong> {ipData.org}</p>
    </div>
  );
}

export default IpDetails;
