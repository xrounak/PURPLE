import express, { Request, Response } from "express";
import { errorHandler } from "./middleware/error.middleware.js";
import router from "./routes/index.js";

const app = express();

app.use(express.json());

app.use("/api/v1", router);
app.get("/", (req: Request, res: Response) => {
    res.send("hey there!")
})
app.use(errorHandler);
export default app;