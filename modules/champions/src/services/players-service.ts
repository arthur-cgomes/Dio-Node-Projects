import {
  findAllPlayers,
  findPlayerById,
} from '../repositories/players.repository';
import { noContent, ok } from '../utils/http-helper';

export const getPlayerService = async () => {
  const data = findAllPlayers;

  if (data) {
    return await ok(data);
  }

  return await noContent();
};

export const getPlayerById = async (id: number) => {
  const data = findPlayerById(id);

  if (data) {
    return await ok(data);
  }

  return await noContent();
};

