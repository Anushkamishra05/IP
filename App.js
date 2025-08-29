import React, { useState } from "react";
import IpForm from "./components/IpForm";
import IpDetails from "./components/IpDetails";
import "./App.css";

function App() {
  const [ipData, setIpData] = useState(null);

  return (
    <div className="App">
      <h1>IP Checker</h1>
      <IpForm setIpData={setIpData} />
      {ipData && <IpDetails ipData={ipData} />}
    </div>
  );
}

export default App;
