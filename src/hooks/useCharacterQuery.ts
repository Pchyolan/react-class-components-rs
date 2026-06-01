import { useQuery } from '@tanstack/react-query';

import { fetchCharacterById } from '../api/rickMortyApi';

export function useCharacterQuery(id: string) {
  return useQuery({
    queryKey: ['character', id],

    queryFn: () =>
      fetchCharacterById(id),

    staleTime: 1000 * 60 * 5,

    retry: false,

    refetchOnWindowFocus: false,

    refetchOnReconnect: false,
  });
}