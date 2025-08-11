import React, { useEffect, useState } from 'react';
import AdminMenu from './AdminMenu';
import { Card, CardContent, Typography, Box, CircularProgress, Alert } from '@mui/material';

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Usuário não autenticado.');
      setLoading(false);
      return;
    }
    fetch('http://localhost:3000/auth/profile', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data.id) {
          setUser(data);
        } else {
          setError('Erro ao carregar perfil.');
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Erro ao conectar com o servidor.');
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AdminMenu />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress color="primary" />
      </Box>
    </Box>
  );
  if (error) return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AdminMenu />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <AdminMenu />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Card sx={{ maxWidth: 400, width: '100%', p: 2, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h5" color="primary" gutterBottom>Perfil do Usuário</Typography>
            <Typography variant="body1"><strong>Nome:</strong> {user.nome}</Typography>
            <Typography variant="body1"><strong>Email:</strong> {user.email}</Typography>
            <Typography variant="body1"><strong>Tipo:</strong> {user.role}</Typography>
            <Typography variant="body1"><strong>ID:</strong> {user.id}</Typography>
            <Typography variant="body1"><strong>Criado em:</strong> {new Date(user.createdAt).toLocaleString()}</Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default ProfilePage;
