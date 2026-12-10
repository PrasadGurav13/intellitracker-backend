import express from "express";
import cors from "cors";
import rootRouter from "./routes";
import { globalErrorHandler } from "./middleware/error.middleware";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', rootRouter);
app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});

app.use(globalErrorHandler);
export default app;
