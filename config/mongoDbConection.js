import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      family: 4
    });

    console.log("✅ Conectado a MongoDb");
  } catch (error) {
    console.log("❌ Error al conectarse a MongoDb");
    console.log(error);
  }
};

export { connectDb };