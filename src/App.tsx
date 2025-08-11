import './App.css';
import PerguntasAdmin from './PerguntasAdmin';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import DashboardPage from './DashboardPage';
import ProfilePage from './ProfilePage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Admin, Resource } from 'react-admin';
import customDataProvider from './dataProvider';
import { UserList, UserEdit, UserCreate } from './users';
import AdminRoute from './AdminRoute';

import { Navigate } from 'react-router-dom';

import AdminUsuariosRoute from './AdminUsuariosRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin/*" element={<AdminRoute />} />
        <Route path="/admin/perguntas" element={<PerguntasAdmin />} />
        <Route path="/admin/profile" element={<ProfilePage />} />
  <Route path="/admin/usuarios/*" element={<AdminUsuariosRoute />} />
        <Route path="/admin" element={<AdminRoute />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
