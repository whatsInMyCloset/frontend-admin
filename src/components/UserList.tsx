import { List, Datagrid, TextField, TextInput } from 'react-admin';

// Filters for the search input
const filters = [
  <TextInput key="search" label="Search" source="q" alwaysOn />,
];

export const UserList = () => (
  <List
    filters={filters}
    perPage={50} 
    sort={{ field: 'id', order: 'ASC' }}
  >
    <Datagrid>
      <TextField source="id" />
      <TextField source="username" />
      <TextField source="email" />
      <TextField source="registeredAt" />
    </Datagrid>
  </List>
);
