import { Outlet } from "react-router-dom";

function Layout() {

return (
    <div className="w-full h-screen flex flex-col md:flex-row">

      {/* Main pane */}
    <div className="flex-1 overflow-y-auto">
        <div className="p-4 2xl:px-10">
    <Outlet />
        </div>
    </div>
    </div>
);
}
export default Layout;
