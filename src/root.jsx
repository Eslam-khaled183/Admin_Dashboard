import { Outlet } from "react-router-dom";
import Appbar from "./MUI-components/Appbar";
import Drawerr from "./MUI-components/Drawer";

// @ts-ignore
const Root = ({user,setclose,setsearchQuery}) => {
  const drawerWidth = 240;

  return (
    <div>
      {user && (
        <>
          <Appbar drawerWidth={drawerWidth} setclose={setclose} user={user} setsearchQuery={setsearchQuery} />
          <Drawerr drawerWidth={drawerWidth} />
        </>
      )}
      <Outlet />
    </div>
  );
};

export default Root;