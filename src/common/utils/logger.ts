export class Logger {

    static log(message: string): void {
        console.log(`[LOG] ${new Date().toISOString()} - ${message}`);
    }

    static error(message: string, error?: unknown): void {
        console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);

        if (error) {
            console.error(error);
        }
    }

    static warn(message: string): void {
        console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
    }

    static debug(message: string): void {
        console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`);
    }
}