import mongoose from "mongoose";

// Connect to MongoDB test database
export const connectTestDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is missing");
  }

  await mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
  await mongoose.connection.dropDatabase();
};

// Disconnect after all tests
export const closeTestDB = async () => {
  await mongoose.disconnect();
  console.log("Test database disconnected");
};
