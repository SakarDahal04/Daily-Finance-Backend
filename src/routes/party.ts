import { Router } from "express";
import { errorHandler } from "../errorHandler.js";
import multer from "multer";
import {
  getPartiesInfo,
  registerParty,
  registerViaExcel,
} from "../controllers/party.js";
import { authMiddleware } from "../middlewares/auth.js";

const partyRouter: Router = Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

partyRouter.post("/register", authMiddleware, errorHandler(registerParty));
partyRouter.get("/", authMiddleware, errorHandler(getPartiesInfo));
partyRouter.post(
  "/register/excelFile",
  authMiddleware,
  upload.single("excelFile"),
  errorHandler(registerViaExcel)
);

export default partyRouter;
