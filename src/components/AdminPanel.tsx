import { Admin, Resource } from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";
import authProvider from "./authProvider";
import { UserList } from "../components/UserList";
import { UserEdit } from "./UserEdit";
import { UserCreate } from "./UserCreate";
import { SwapList } from "./SwapList";

import Dashboard from "./Dashboard";

const dataProvider = simpleRestProvider(process.env.REACT_APP_API_URL || "http://localhost:13000");

const AdminPanel: React.FC = () => {
  return (
    <Admin dataProvider={dataProvider} authProvider={authProvider} dashboard={Dashboard}>
      <Resource name="Users" list={UserList} edit={UserEdit} create={UserCreate} />
      <Resource name="Swaps" list={SwapList} />
    </Admin>

  );
};

export default AdminPanel;
