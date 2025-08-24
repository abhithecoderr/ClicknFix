import { Router } from "express";
import { getComplaintById, getComplaints, postComplaints } from "../controllers/complaint.js";

const ComplaintRouter = Router();

ComplaintRouter.get('/', getComplaints);
ComplaintRouter.get('/complaint/:id', getComplaintById);
ComplaintRouter.post('/', postComplaints);

export default ComplaintRouter;