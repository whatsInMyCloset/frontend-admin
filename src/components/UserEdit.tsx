import { FormLabel } from '@mui/material';
import * as React from 'react';
import { Edit, SimpleForm, TextInput, ImageField, ArrayField, Datagrid, TextField, useGetRecordId } from 'react-admin';
import { SentMessages } from './MessageList';
import { UserSwap } from './UserSwap';

export const UserEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="id" disabled />
      <TextInput source="name" />
      <TextInput source="username" />
      <TextInput source="email" />
      <TextInput source="profilePicture" label="Profile Picture URL" />
      <ImageField source="profilePicture" label="Profile Picture" />

      <FormLabel>User Swaps</FormLabel>
      <UserSwap userId={useGetRecordId()}></UserSwap>

      <FormLabel>User Friends</FormLabel>
      <ArrayField source="friends">
        <Datagrid>
          <TextField source="id" />
          <TextField source="name" />
          <TextField source="email" />
        </Datagrid>
      </ArrayField>

      <FormLabel>User Messages</FormLabel>
      <SentMessages userId={useGetRecordId()}></SentMessages>

    </SimpleForm>
  </Edit>
);