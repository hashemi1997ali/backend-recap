import express from "express";
import "#db";
import { errorHandler, timeLogger } from "#middlewares";
import { authRouter, postRouter } from "#routers";
import cookieParser from "cookie-parser";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cookieParser());

app.use(timeLogger);

app.use("/posts", postRouter);
app.use("/auth", authRouter);

app.use(errorHandler);

app.listen(port, () =>
  console.log(`\x1b[31m📡 Server is running at http://localhost:${port}\x1b`),
);
