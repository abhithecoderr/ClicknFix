import { Router } from "express";
import { getTownById} from "../controllers/town.js";

const townRouter = Router();

townRouter.get("/town/:id", getTownById);

export default townRouter;