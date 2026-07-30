import mongoose from "mongoose";
import { env } from "../config/env";
import { Logger } from "../../common/utils/logger";

export const connectDatabase = async (): Promise<void> => {

    try {

        await mongoose.connect(env.mongoUri);

        Logger.log("MongoDB Connected Successfully");

    } catch (error) {

        Logger.error("MongoDB Connection Failed", error);

        process.exit(1);
    }
};