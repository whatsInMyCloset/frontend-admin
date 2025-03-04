import { List, Datagrid, TextField, DateField } from 'react-admin';

interface UserSwapProps {
  userId: string | number;
}

export const UserSwap = ({ userId }: UserSwapProps) => {
  const endpoint = `swaps/user/${userId}`;
  return (
    <List resource={endpoint}>
      <Datagrid>
        <TextField source="id" />
        <TextField source="itemId" />
        <TextField source="status" />
        <DateField source="registeredAt" showTime />
      </Datagrid>
    </List>
  );
};