import { PlayerModel } from '../models/player-model';

const database: PlayerModel[] = [
  {
    id: 1,
    name: 'Lionel Messi',
    club: 'Inter Miami',
    nationality: 'Argentina',
    position: 'Forward',
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 92,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 64,
    },
  },
  {
    id: 2,
    name: 'Cristiano Ronaldo',
    club: 'Al-Nassr',
    nationality: 'Portugal',
    position: 'Forward',
    statistics: {
      Overall: 90,
      Pace: 78,
      Shooting: 93,
      Passing: 82,
      Dribbling: 85,
      Defending: 35,
      Physical: 75,
    },
  },
  {
    id: 3,
    name: 'Kylian Mbappé',
    club: 'Paris Saint-Germain',
    nationality: 'France',
    position: 'Forward',
    statistics: {
      Overall: 91,
      Pace: 97,
      Shooting: 89,
      Passing: 80,
      Dribbling: 92,
      Defending: 36,
      Physical: 78,
    },
  },
  {
    id: 4,
    name: 'Kevin De Bruyne',
    club: 'Manchester City',
    nationality: 'Belgium',
    position: 'Midfielder',
    statistics: {
      Overall: 91,
      Pace: 76,
      Shooting: 86,
      Passing: 94,
      Dribbling: 87,
      Defending: 64,
      Physical: 74,
    },
  },
  {
    id: 5,
    name: 'Erling Haaland',
    club: 'Manchester City',
    nationality: 'Norway',
    position: 'Forward',
    statistics: {
      Overall: 90,
      Pace: 89,
      Shooting: 94,
      Passing: 65,
      Dribbling: 80,
      Defending: 45,
      Physical: 88,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};
