import client from '../client';
import { LoginFormInputs, RegisterInputs } from '../../types';

export const authApi = {
  login: (data: LoginFormInputs) => {
    const formData = new URLSearchParams();
    formData.append('username', data.email); 
    formData.append('password', data.senha); 
    return client.post('/auth/login', formData); 
  },
  register: (data: RegisterInputs) => client.post('/auth/register', data),
};
