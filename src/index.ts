import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import rootRouter from "./routes/root.js";
import cors from "cors";
import { errorMiddleware } from "./middlewares/errors.js";

dotenv.config();
const PORT = Number(process.env.PORT) || 3000;

const app: Express = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send("hello thre mate");
});

app.use((req, res, next) => {
  console.log(`Incoming Request: ${req.method} ${req.url}`);
  next();
});

app.use("/api", rootRouter);

app.use(errorMiddleware);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
