import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";
import PostModal from "../components/PostModal";

const MainLayout = () => {
  return (
    <div className='flex flex-col h-[100vh]'>
      {/* <RouterProvider router={Router} />   */}
      <NavBar/>
      <div className='flex h-full'>
        <SideBar/>
        <div className='w-full h-[calc(100vh-80px)] overflow-y-auto p-[30px]'>
          <Outlet />
        </div>
      </div>
      <PostModal />
    </div>
  );
};

export default MainLayout;
