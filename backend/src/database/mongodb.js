const { MongoClient } = require('mongodb');
require('dotenv').config();

let client;
let db;

async function connectToDatabase() {
  if (db) return db;
  client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  db = client.db(process.env.DATABASE_NAME);
  console.log('✅ Successfully connected to MongoDB!');
  return db;
}

function getDatabase() {
  if (!db) throw new Error('Database not connected!');
  return db;
}

async function closeConnection() {
  if (client) await client.close();
}

module.exports = { connectToDatabase, getDatabase, closeConnection };
