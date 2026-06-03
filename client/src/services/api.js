import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'/api'});
api.interceptors.request.use((config)=>{const token=localStorage.getItem('portfolio_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
export const crud=(resource)=>({list:(params)=>api.get(`/${resource}`,{params}).then(r=>r.data),create:(data)=>api.post(`/${resource}`,data).then(r=>r.data),update:(id,data)=>api.put(`/${resource}/${id}`,data).then(r=>r.data),remove:(id)=>api.delete(`/${resource}/${id}`).then(r=>r.data)});
export const authApi={login:(data)=>api.post('/auth/login',data).then(r=>r.data),register:(data)=>api.post('/auth/register',data).then(r=>r.data)};
export const blogApi={...crud('blogs'),getBySlug:(slug)=>api.get(`/blogs/${slug}`).then(r=>r.data)};
export const contactApi={send:(data)=>api.post('/contact',data).then(r=>r.data),list:(params)=>api.get('/contact',{params}).then(r=>r.data),remove:(id)=>api.delete(`/contact/${id}`).then(r=>r.data)};
export default api;
