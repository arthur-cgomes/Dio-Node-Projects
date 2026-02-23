import { FilterPodCastModel } from '../models/filter-podcast-model';
import { repositoryPodcast } from '../repositories/podcast-model';
import { StatusCode } from '../utils/status-code';

export const serviceListEpisodes = async (): Promise<FilterPodCastModel> => {
  const data = await repositoryPodcast();

  const responseFormat: FilterPodCastModel = {
    statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
    body: data,
  };

  return responseFormat;
};
