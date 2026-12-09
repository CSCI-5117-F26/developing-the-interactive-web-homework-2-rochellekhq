import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 10000
});

try {
  console.log('Attempting MongoDB connection...');

  await client.connect();

  console.log('Connected successfully!');

  const db = client.db(process.env.MONGODB_DB);
  console.log(await db.command({ ping: 1 }));

} catch (error) {
  console.error('Connection failed:', error);
} finally {
  await client.close();
}