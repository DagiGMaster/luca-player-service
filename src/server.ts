import mongoose from "mongoose";
import app from "./app";

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGO_CONNECTION_STRING;

if (!mongoUri) {
  console.error("Missing MONGO_CONNECTION_STRING environment variable.");
  process.exit(1);
}

mongoose.set("strictQuery", false);

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Player service listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  });
