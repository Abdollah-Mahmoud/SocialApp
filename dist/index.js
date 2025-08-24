"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const db_connection_1 = __importDefault(require("./db/db.connection"));
const app_controller_1 = __importDefault(require("./app.controller"));
const startApp = async () => {
    await (0, db_connection_1.default)();
    (0, app_controller_1.default)();
};
startApp();
