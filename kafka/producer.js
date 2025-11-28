const kafka = require("./kafka");
const producer = kafka.producer();

async function initProducer() {
  await producer.connect();
  console.log("Kafka Producer connected");
}

async function sendMessage(topic, message) {
  await producer.send({
    topic,
    messages: [{ value: message }],
  });
}

module.exports = { initProducer, sendMessage };
