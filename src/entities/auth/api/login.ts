export type LoginDto = {
  username: string;
  password: string;
  expiresInMins: number;
};

export type LoginResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};

export const loginRequest = async (data: LoginDto): Promise<LoginResponse> => {
  const res = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ...data, expiresInMins: 30 }),
  });

  if (!res.ok) {
    throw new Error('Ошибка авторизации');
  }

  return res.json();
};
