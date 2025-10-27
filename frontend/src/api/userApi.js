import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../../../backendsql/controllers/userController';

export const useUsers = (enabled=ture) => {
  return useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
    enabled,
  });
};
