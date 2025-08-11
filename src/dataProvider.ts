import { Admin, Resource } from 'react-admin';
import simpleRestProvider from 'ra-data-simple-rest';
import { UserList, UserEdit, UserCreate } from './users';

const customDataProvider = {
  ...simpleRestProvider('http://localhost:3000'),
  getList: (resource: string, params: any) => {
    if (resource === 'users') {
      const token = localStorage.getItem('token');
      return fetch('http://localhost:3000/auth/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })
        .then(response => response.json())
        .then(data => ({ data: [data], total: 1 }));
    }
    return simpleRestProvider('http://localhost:3000').getList(resource, params);
  },
  getOne: (resource: string, params: any) => {
    if (resource === 'users') {
      const token = localStorage.getItem('token');
      return fetch('http://localhost:3000/auth/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })
        .then(response => response.json())
        .then(data => ({ data }));
    }
    return simpleRestProvider('http://localhost:3000').getOne(resource, params);
  },
};

export default customDataProvider;
