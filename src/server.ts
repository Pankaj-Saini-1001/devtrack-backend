import app from "./app";
import { env } from "./core/config/env";
import { connectDatabase } from "./core/database/database";
import { Logger } from "./common/utils/logger";

const startServer = async () => {

    try {

        Logger.log("Starting DevTrack Backend...");

        await connectDatabase();

        app.listen(env.port, () => {

            Logger.log(`Server running on http://localhost:${env.port}`);

        });

    } catch (error) {

        Logger.error("Application Startup Failed", error);
    }
};

startServer();