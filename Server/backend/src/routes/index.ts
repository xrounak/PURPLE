import { Router ,Request, Response} from "express";

import authRouter from "../modules/auth/auth.route.js";
import projectRouter from "../modules/projects/project.route.js";
// import userRouter from "./user.route.js";

const router = Router();

router.use('/auth',authRouter);
router.use('/project',projectRouter);
// router.use('/user',userRouter);
router.get("/",(req :Request, res:Response)=>{
    res.send("youre acessing the internal routes")
})

export default router;