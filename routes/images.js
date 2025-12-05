import express from "express";
import { imagesPayload } from "../data/imagesData.js";

const router = express.Router();

router.get("/", (req, res) => {
  const safeCopy = JSON.parse(JSON.stringify(imagesPayload));
  res.status(200).json(safeCopy);
});

export default router;
