import { List, Datagrid, TextField, EmailField, EditButton, Edit, SimpleForm, TextInput, Create } from 'react-admin';

export const UserList = (props: any) => (
  <List {...props}>
    <Datagrid>
      <TextField source="id" />
      <TextField source="nome" />
      <EmailField source="email" />
      <TextField source="role" />
      <EditButton />
    </Datagrid>
  </List>
);

export const UserEdit = (props: any) => (
  <Edit {...props}>
    <SimpleForm>
      <TextInput source="nome" />
      <TextInput source="email" />
      <TextInput source="role" />
    </SimpleForm>
  </Edit>
);

export const UserCreate = (props: any) => (
  <Create {...props}>
    <SimpleForm>
      <TextInput source="nome" />
      <TextInput source="email" />
      <TextInput source="senha" />
      <TextInput source="role" />
    </SimpleForm>
  </Create>
);
