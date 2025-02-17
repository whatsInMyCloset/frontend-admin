import { Admin, Resource } from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";
import { UserList } from "../components/UserList";
import { UserEdit } from "./UserEdit";
import { UserCreate } from "./UserCreate";
import { SwapList } from "./SwapList";

const dataProvider = simpleRestProvider("http://localhost:13000");

const AdminPanel: React.FC = () => {
  return (
    <Admin dataProvider={dataProvider}>
      <Resource name="Users" list={UserList} edit={UserEdit} create={UserCreate} />
      <Resource name="Swaps" list={SwapList} />
    </Admin>
  );
};

export default AdminPanel;