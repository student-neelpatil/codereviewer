import express from "express"
import getcode from "../controller/controller.js";

const router=express.Router();

router.post('/code', getcode)

export default router;