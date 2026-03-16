import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const produtosAPI = {
  listar: () => api.get('/produtos'),
  criar: (data: any) => api.post('/produtos', data),
};

export default api;
