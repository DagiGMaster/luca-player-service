"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGO_CONNECTION_STRING;
if (!mongoUri) {
    console.error("Missing MONGO_CONNECTION_STRING environment variable.");
    process.exit(1);
}
mongoose_1.default.set("strictQuery", false);
mongoose_1.default
    .connect(mongoUri)
    .then(() => {
    console.log("Connected to MongoDB");
    app_1.default.listen(port, () => {
        console.log(`Player service listening on port ${port}`);
    });
})
    .catch((error) => {
    console.error("MongoDB connection failed", error);
    process.exit(1);
});
