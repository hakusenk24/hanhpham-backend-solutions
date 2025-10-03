import { Request, Response, NextFunction } from "express";
import { Logger } from "pino";

interface RequestWithLogger extends Request {
  log: Logger;
}

export const errorHandler = (
  err: Error,
  req: RequestWithLogger,
  res: Response,
  next: NextFunction
) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Log error with Pino
  req.log.error(
    {
      err,
      statusCode,
      stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
    },
    err.message
  );

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
