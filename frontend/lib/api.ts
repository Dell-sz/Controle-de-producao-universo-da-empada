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

export const producaoAPI = {
  listar: () => api.get('/producao'),
  hoje: () => api.get('/producao/hoje'),
  detalhe: (id: string) => api.get(`/producao/${id}`),
  criar: (data: any) => api.post('/producao', data),
};

export const vendasAPI = {
  listar: () => api.get('/vendas'),
  hoje: () => api.get('/vendas/hoje'),
  detalhe: (id: string) => api.get(`/vendas/${id}`),
  criar: (data: any) => api.post('/vendas', data),
};

export const estoqueAPI = {
  listar: () => api.get('/estoque'),
  alertas: () => api.get('/estoque/alertas'),
};

export const perdasAPI = {
  listar: () => api.get('/perdas'),
  criar: (data: any) => api.post('/perdas', data),
};

export default api;
