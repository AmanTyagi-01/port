import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "./logger";

mongoose.set("strictQuery", true);

let mongoMemoryServerInstance: any = null;

export async function connectDatabase(uri: string = env.MONGODB_URI): Promise<typeof mongoose> {
  try {
    mongoose.connection.on("connected", () => {
      logger.info({ db: mongoose.connection.name }, "MongoDB connected");
    });
    mongoose.connection.on("error", (err) => {
      logger.error({ err }, "MongoDB connection error");
    });
    mongoose.connection.on("disconnected", () => {
      logger.warn("MongoDB disconnected");
    });

    await mongoose.connect(uri, {
      maxPoolSize: 20,
      serverSelectionTimeoutMS: 3000,
    });

    return mongoose;
  } catch (err) {
    if (env.NODE_ENV !== "production") {
      logger.warn("Local MongoDB connection failed — starting in-memory MongoMemoryServer fallback...");
      try {
        const { MongoMemoryServer } = await import("mongodb-memory-server");
        mongoMemoryServerInstance = await MongoMemoryServer.create();
        const memUri = mongoMemoryServerInstance.getUri();
        logger.info({ memUri }, "MongoMemoryServer started successfully");
        await mongoose.connect(memUri);
        return mongoose;
      } catch (memErr) {
        logger.error({ memErr }, "Failed to start MongoMemoryServer fallback");
        process.exit(1);
      }
    }
    logger.error({ err }, "Failed to connect to MongoDB");
    process.exit(1);
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  if (mongoMemoryServerInstance) {
    await mongoMemoryServerInstance.stop();
  }
}

