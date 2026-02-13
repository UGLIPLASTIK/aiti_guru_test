import { create } from 'zustand';

type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
};

type AuthState = {
  user: User | null;
  token: string | null;

  isAuth: boolean;

  login: (user: User, token: string, remember: boolean) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuth: false,

  login: (user, token, remember) => {
    set({
      user,
      token,
      isAuth: true,
    });

    const storage = remember ? localStorage : sessionStorage;

    storage.setItem(
      'auth',
      JSON.stringify({
        user,
        token,
      }),
    );
  },

  logout: () => {
    set({
      user: null,
      token: null,
      isAuth: false,
    });

    localStorage.removeItem('auth');
    sessionStorage.removeItem('auth');
  },
}));
