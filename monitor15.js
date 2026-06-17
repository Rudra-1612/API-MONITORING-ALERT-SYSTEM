const axios = require("axios");
const cron = require("node-cron");

const API_TO_MONITOR = "https://jsonplaceholder.typicode.com/posts";

cron.schedule("*/10 * * * * *", async () => {
  const start = Date.now();

  try {
    const res = await axios.get(API_TO_MONITOR);
    const responseTime = Date.now() - start;

    await axios.post("http://localhost:5000/log", {
      status: "UP",
      time: responseTime,
      date: new Date()
    });

    if (responseTime > 1000) {
      console.log("⚠️ Slow API ALERT!");
    }

  } catch (err) {
    await axios.post("http://localhost:5000/log", {
      status: "DOWN",
      time: 0,
      date: new Date()
    });

    console.log("❌ API DOWN ALERT!");
  }
});