import{Navigate}from'react-router-dom';
export default function ProtectedRoute({children}){return localStorage.getItem('portfolio_token')?children:<Navigate to="/admin" replace/>}
