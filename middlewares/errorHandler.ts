import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../types.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status = err instanceof HttpError ? err.status : 500;
  const pesan = err.message || "Terjadi kesalahan pada server";

  res.status(status).json({
    pesan,
    status,
  });
}
import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../types.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status = err instanceof HttpError ? err.status : 500;
  const pesan = err.message || "Terjadi kesalahan pada server";

  res.status(status).json({
    pesan,
    status,
  });
}

import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../types.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status = err instanceof HttpError ? err.status : 500;
  const pesan = err.message || "Terjadi kesalahan pada server";

  res.status(status).json({
    pesan,
    status,
  });
}
import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../types.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status = err instanceof HttpError ? err.status : 500;
  const pesan = err.message || "Terjadi kesalahan pada server";

  res.status(status).json({
    pesan,
    status,
  });
}
