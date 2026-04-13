import SignUp from "../components/SignUp";
import SignIn from "../components/SignIn";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Explore from "../pages/Explore";
import Notification from "../pages/Notification";
import Profile from "../pages/Profile";
import Edit from "../pages/EditModel";
import Posts from "../components/Posts";
import Likes from "../components/Likes";
import Followers from "../components/Followers";
import Following from "../components/Following";
import Follow from "../pages/Follow";
import ProtectedRoute from "../components/ProtectedRoute";

const mainRouter = [
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            path: "/",
            element: <Home />,
          },
          {
            path: "/explore",
            element: <Explore />,
          },
          {
            path: "/profile",
            element: <Profile />,
            children: [
              {
                path: "/profile/posts",
                element: <Posts />,
              },
              {
                path: "/profile/likes",
                element: <Likes />,
              },
            ],
          },
          {
            path: "/follow",
            element: <Follow />,
            children: [
              {
                path: "/follow/followers",
                element: <Followers />,
              },
              {
                path: "/follow/following",
                element: <Following />,
              },
            ],
          },
          {
            path: "/edit",
            element: <Edit />,
          },
        ],
      },
    ],
  },
];
export default mainRouter;
