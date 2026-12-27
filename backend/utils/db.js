const mongoose = require("mongoose");

module.exports.dbConnection = async () => {
  const dbUsername = process.env.DB_USERNAME;
  const dbPassword = process.env.DB_PASSWORD;
  const mongoDB = `mongodb://${dbUsername}:${dbPassword}@ac-1ksaysc-shard-00-00.9j0spjw.mongodb.net:27017,ac-1ksaysc-shard-00-01.9j0spjw.mongodb.net:27017,ac-1ksaysc-shard-00-02.9j0spjw.mongodb.net:27017/ecommerce?ssl=true&replicaSet=atlas-ekg7ue-shard-0&authSource=admin`;

  try {
    await mongoose.connect(mongoDB);
    console.log("Database Connected");
  } catch (e) {
    console.log(e.message);
  }
};

module.exports.disconnectFromMongoDB = async () => {
  await mongoose.connection.close();
  console.log("Database Disconnected");
};