import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
});

export const apiProdutos = {
  list: () => api.get('/produtos'),
  create: (data: any) => api.post('/produtos', data),
};

export const apiProducao = {
  list: () => api.get('/producao'),
  create: (data: any) => api.post('/producao', data),
};

export const apiVendas = {
  list: () => api.get('/vendas'),
  create: (data: any) => api.post('/vendas', data),
};

export default api;
