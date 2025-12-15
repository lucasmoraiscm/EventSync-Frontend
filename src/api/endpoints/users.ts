import client from '../client';
import { User, EditProfileInputs } from '../../types';

export const usersApi = {
  getMe: () => client.get<User>('/users/me'),
  updateMe: (data: EditProfileInputs) => client.put('/users/me', data),
};
