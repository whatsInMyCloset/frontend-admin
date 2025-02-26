import { List, Datagrid, TextField, DateField } from 'react-admin';

interface SentMessagesProps {
  userId: string | number;
}

export const SentMessages = ({ userId } : SentMessagesProps ) => {
  const endpoint = `messages/sent/${userId}`

  return (
    <List resource= {endpoint}>
      <Datagrid>
        <TextField source="id" />
        <TextField source="receiver.username" />
        <TextField source="content" />
        <DateField source="sentAt" showTime />
        <DateField source="isRead" />
      </Datagrid>
    </List>
  )
};