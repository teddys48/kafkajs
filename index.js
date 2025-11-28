const express = require("express");
const { initProducer, sendMessage } = require("./kafka/producer");
const { initConsumer } = require("./kafka/consumer");

const app = express();
app.use(express.json());

app.post("/publish", async (req, res) => {
  const { message } = req.body;

  try {
    await sendMessage("test-topic", message);
    return res.json({ success: true, sent: message });
  } catch (err) {
    console.error("Error sending:", err);
    return res.status(500).json({ error: "Kafka send error" });
  }
});

async function start() {
  await initProducer();
  await initConsumer();

  app.listen(3000, () => {
    console.log("Express running on http://localhost:3000");
  });
}

start();
