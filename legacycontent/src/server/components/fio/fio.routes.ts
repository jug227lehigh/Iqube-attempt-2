import { Router } from "express";
import { MapPubKeyToFioAdd } from "./fio.controller";

const FioRoutes = Router();

FioRoutes.post("/map-address", MapPubKeyToFioAdd);

export default FioRoutes;
