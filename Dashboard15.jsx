import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis } from "recharts";

function Dashboard() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    setInterval(() => {
      axios.get("http://localhost:5000/logs")
        .then(res => setLogs(res.data));
    }, 2000);
  }, []);

  return (
    <div>
      <h2>API Logs</h2>

      {logs.map((log, i) => (
        <div key={i}>
          {log.status} - {log.time}ms
        </div>
      ))}

      <LineChart width={400} height={200} data={logs}>
        <XAxis dataKey="date" />
        <YAxis />
        <Line type="monotone" dataKey="time" />
      </LineChart>
    </div>
  );
}

export default Dashboard;