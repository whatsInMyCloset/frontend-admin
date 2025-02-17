import { List, Datagrid, TextField, DateField } from 'react-admin';

export const SwapList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <TextField source="itemId" />
      <TextField source="userId" />
      <TextField source="mediaUrl" />
      <TextField source="status" />
      <DateField source="registeredAt" showTime />
      <DateField source="updatedAt" showTime />
    </Datagrid>
  </List>
);