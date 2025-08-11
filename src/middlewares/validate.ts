
import { NextFunction, Request, Response } from "express";
import { ObjectSchema } from "joi";
import {Logger, Log} from "../libs/loggers";

export default function validate(schema: ObjectSchema) {
  return async function validator(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    if (!req.body) {
      next();
    }
    try {
      await schema.validateAsync(req.body, { abortEarly: false });
    } catch (error: any) {
      const errorMsg = Log('Request Validation',error,req);
      Logger.error(error.message,errorMsg);
      next(error);
      res.status(500).json({
        status: "Internal Validation!",
        message: error.message,
      });
    }
    next();
  };
};


  