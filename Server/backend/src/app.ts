import express, {Request,Response } from "express";

import router from "./routes/index.js";

const app = express();

app.use(express.json());


app.use("/api/v1", router);
app.get("/",(req : Request,res : Response)=>{
    res.send("hey there!")
})
export default app;