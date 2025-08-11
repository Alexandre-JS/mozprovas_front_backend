import React, { useState } from 'react';
import { Card, CardContent, Typography, TextField, Button, Box, CircularProgress, Alert } from '@mui/material';

const RegisterPage: React.FC = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validateEmail = (email: string) => {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!nome || !email || !password) {
      setError('Preencha todos os campos.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Email inválido.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha: password }),
      });
      const data = await response.json();
      if (response.ok && data.id) {
        setSuccess('Cadastro realizado com sucesso!');
        setNome('');
        setEmail('');
        setPassword('');
      } else {
        setError(data.message || 'Erro ao cadastrar');
      }
    } catch (err) {
      setError('Erro ao conectar com o servidor.');
    }
    setLoading(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Card sx={{ maxWidth: 400, width: '100%', p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" color="primary" gutterBottom>Registrar-se</Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Nome"
              value={nome}
              onChange={e => setNome(e.target.value)}
              required
              fullWidth
              margin="normal"
            />
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              fullWidth
              margin="normal"
            />
            <TextField
              label="Senha"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              fullWidth
              margin="normal"
            />
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={loading}
              sx={{ mt: 2 }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Cadastrar'}
            </Button>
          </form>
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Button variant="text" onClick={() => window.location.href = '/'}>Voltar ao Login</Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterPage;
