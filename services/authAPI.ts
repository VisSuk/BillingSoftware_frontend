import { User } from '../types';
import { handleLoginApi, handleRegisterApi } from './allApi';

export const authAPI = {
  login: async (email: string, password: string): Promise<User> => {
    try {
      const result = await handleLoginApi({ email, password });

      if (result.status === 200) {
        const { existingUser, token } = result.data;
        console.log(existingUser)

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(existingUser));
        localStorage.setItem('isAuthenticated', 'true');

        return existingUser;
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error: any) {
      throw new Error(error?.message || 'Invalid credentials');
    }
  },

  signup: async (data: any): Promise<void> => {
    try {
      const result = await handleRegisterApi(data);

      if (result.status === 201) {
        alert('User registered successfully');
      } else if (result.status === 400) {
        alert('User already exists');
      } else {
        alert('Something went wrong');
      }
    } catch (error: any) {
      alert(error?.message || 'Something went wrong');
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
  },

  getCurrentUser: (): User | null => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: (): boolean => {
    return Boolean(localStorage.getItem('token'));
  }
};
