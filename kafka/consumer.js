const kafka = require("./kafka");

const consumer = kafka.consumer({ groupId: "express-group" });

async function initConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: "test-topic", fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(`Received message: ${message.value.toString()}`);
    },
  });

  console.log("Kafka Consumer connected");
}

module.exports = { initConsumer };
