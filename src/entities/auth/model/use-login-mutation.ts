import { useMutation } from '@tanstack/react-query';
import { loginRequest, type LoginDto } from '../api/login';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: (data: LoginDto) => loginRequest(data),
  });
};
