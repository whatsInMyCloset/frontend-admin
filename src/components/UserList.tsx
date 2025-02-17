import { List, Datagrid, TextField, TextInput } from 'react-admin';

// Define the filter component with proper TypeScript types
const filters = [
  <TextInput label="Search" source="q" alwaysOn />,
];

export const UserList = () => (
  <List filters={filters}>
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="email" />
    </Datagrid>
  </List>
);