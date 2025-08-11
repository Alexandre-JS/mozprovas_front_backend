import React from 'react';
import { Box } from '@mui/material';
import AdminMenu from './AdminMenu';
import { UserList, UserEdit, UserCreate } from './users';
import { Admin, Resource } from 'react-admin';
import customDataProvider from './dataProvider';

const AdminUsuariosRoute: React.FC = () => {
  console.log('Renderizando página de gestão de usuários');
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8f9fa' }}>
      <AdminMenu />
      <Box sx={{ flex: 1, p: 4 }}>
        <Admin dataProvider={customDataProvider}>
          <Resource name="users" list={UserList} edit={UserEdit} create={UserCreate} />
        </Admin>
      </Box>
    </Box>
  );
};

export default AdminUsuariosRoute;
