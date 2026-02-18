import { NextFunction, Request, Response } from "express";
import FioServices from "../../../services/Fio.service";

export const MapPubKeyToFioAdd = async (
 req: Request,
 res: Response,
 Next: NextFunction,
) => {
 try {
  const { fioHandle, publicKey } = req.body;
  const fioSDK = new FioServices();
  await fioSDK.mapAddressToHandle(fioHandle, publicKey);
 } catch (error) {
  console.log(error);
 }
};
