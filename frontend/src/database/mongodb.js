const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI || "mongodb+srv://adminuser:your_password_here@craftfaircluster.jccx0s3.mongodb.net/?retryWrites=true&w=majority&appName=CraftFairCluster";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let database;

async function connectToDatabase() {
  try {
    // Connect the client to the server
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("✅ Successfully connected to MongoDB!");

    // Select the database
    database = client.db("craftfairdb");

    return database;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
}

function getDatabase() {
  if (!database) {
    throw new Error("Database not connected. Call connectToDatabase() first.");
  }
  return database;
}

async function closeConnection() {
  try {
    await client.close();
    console.log("🔒 MongoDB connection closed.");
  } catch (error) {
    console.error("❌ Error closing MongoDB connection:", error);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('🛑 Received SIGINT. Closing MongoDB connection...');
  await closeConnection();
  process.exit(0);
});

module.exports = {
  connectToDatabase,
  getDatabase,
  closeConnection
};
