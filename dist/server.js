"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const PORT = env_1.env.PORT;
const db_1 = __importDefault(require("./config/db"));
(0, db_1.default)();
app_1.default.listen(PORT, () => {
    console.log(`Server running in ${env_1.env.NODE_ENV} mode on port ${PORT}`);
});
