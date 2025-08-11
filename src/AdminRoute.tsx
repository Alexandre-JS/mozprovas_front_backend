import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, CircularProgress, Alert } from '@mui/material';
import { Navigate } from 'react-router-dom';
import AdminMenu from './AdminMenu';
import Grid from '@mui/material/Grid';

const AdminRoute: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsAdmin(false);
      setLoading(false);
      setError('Token não encontrado.');
      return;
    }
    fetch('http://localhost:3000/auth/profile', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(async res => {
        const data = await res.json();
        if (data.role === 'admin') {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
          setError('Acesso negado.');
        }
        setLoading(false);
      })
      .catch(() => {
        setIsAdmin(false);
        setLoading(false);
        setError('Erro ao verificar perfil.');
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
  if (!isAdmin) return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AdminMenu />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Alert severity="error">{error || 'Acesso negado.'}</Alert>
      </Box>
    </Box>
  );

  // Conteúdo do dashboard
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <AdminMenu />
      <Box sx={{ flex: 1, p: 4 }}>
        <Typography variant="h4" color="primary" fontWeight={600} gutterBottom>
          Dashboard Admin
        </Typography>
        <Grid container spacing={3}>
        
            <Card sx={{ boxShadow: 2 }}>
              <CardContent>
                <Typography variant="h6" color="text.secondary">Total de Perguntas</Typography>
                <Typography variant="h3" color="primary">--</Typography>
              </CardContent>
            </Card>
        
         
            <Card sx={{ boxShadow: 2 }}>
              <CardContent>
                <Typography variant="h6" color="text.secondary">Total de Usuários</Typography>
                <Typography variant="h3" color="primary">--</Typography>
              </CardContent>
            </Card>
         
 
            <Card sx={{ boxShadow: 2 }}>
              <CardContent>
                <Typography variant="h6" color="text.secondary">Total de Respostas</Typography>
                <Typography variant="h3" color="primary">--</Typography>
              </CardContent>
            </Card>
          
        </Grid>
        {/* Adicione mais cards ou gráficos conforme necessário */}
      </Box>
    </Box>
  );
};

export default AdminRoute;
