import {Router} from 'express';
import authRouter from './auth.js';
import partyRouter from './party.js';

const rootRouter = Router()

rootRouter.use("/auth", authRouter);
rootRouter.use("/parties", partyRouter)

export default rootRouter;