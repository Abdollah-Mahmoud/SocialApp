// setup env
import { resolve } from "node:path";
import { config } from "dotenv";
config({ path: resolve("./config/.env.development") });

// load express and its types
import type { Request, Response, Express} from "express";
import express from "express";

// third party middleware
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

// module routing
import authController from "./modules/auth/auth.controller";
import { globalErrorHandling } from "./utils/response/error.response";

// handles api ratelimit on api requests
const limiter = rateLimit({
  windowMs: 60 * 60000,
  limit: 2000,
  message: { error: "Too many requests try again later" },
  statusCode: 429,
});

// app start point
const bootstrap = (): void => {
  const port: number | string = process.env.PORT || 5000;
  const app: Express = express();

  // global middleware
  app.use(cors());
  app.use(express.json());
  app.use(helmet());
  app.use(limiter);

  // app routing
  app.get("/", (req: Request, res: Response) => {
    res.json({
      message: `welcome to ${process.env.APPLICATION_NAME} backend landing page`,
    });
  });

  //subapp routing modules
  app.use("/auth", authController);

  // invalid routing
  app.use("{/*dummy}", (req: Request, res: Response) => {
    return res.status(404).json({ message: "invalid routing" });
  });
  // global error handling
  app.use(globalErrorHandling);

  // start server
  app.listen(port, () => {
    console.log(`server is running on port ====== ${port}`);
  });
};

export default bootstrap;
