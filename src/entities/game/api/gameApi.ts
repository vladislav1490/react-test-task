import { baseApi } from 'shared/api/baseApi';
import { Game, GameApiResponse } from '../model/types';

export const gameApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGames: builder.query<Game[], void>({
      query: () => 'game/list?partner_name=belparyaj',
      transformResponse: (response: GameApiResponse) => response.result,
    }),
  }),
});

export const { useGetGamesQuery } = gameApi;
