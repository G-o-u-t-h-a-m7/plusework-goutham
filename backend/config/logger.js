import fs from "node:fs";
import path from "node:path";
import winston from "winston";

const logsDir = path.resolve(process.cwd(), "logs");
fs.mkdirSync(logsDir, { recursive: true });

const transports = [
  new winston.transports.File({
    filename: path.join(logsDir, "error.log"),
    level: "error",
  }),
  new winston.transports.File({
    filename: path.join(logsDir, "activity.log"),
  }),
];

if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test") {
  transports.push(
    new winston.transports.Console({
      format: winston.format.simple(),
    })
  );
}

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports,
});

export default logger;
