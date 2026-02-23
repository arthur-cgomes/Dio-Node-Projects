import { Request, Response } from 'express';
import * as playerService from '../services/players-service';

export const getPlayer = async (req: Request, res: Response) => {
  const httpResponse = await playerService.getPlayerService();
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const httpResponse = await playerService.getPlayerById(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

