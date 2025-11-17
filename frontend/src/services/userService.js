import api from './api';

export const registerUser = async (payload) => {
  const { data } = await api.post('/users/register', payload);
  return data;
};

export const loginUser = async (username, password) => {
  const form = new URLSearchParams();
  form.append('username', username);
  form.append('password', password);
  const { data } = await api.post('/users/login', form);
  localStorage.setItem('access_token', data.access_token);
  return data;
};

export const listUsers = async () => {
  const { data } = await api.get('/users');
  return data;
};

export const updateUser = async (id, payload) => {
  const { data } = await api.put(`/users/${id}`, payload);
  return data;
};

export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
};
