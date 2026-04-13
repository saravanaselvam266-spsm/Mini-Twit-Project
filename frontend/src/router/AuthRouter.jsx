import SignUp from "../components/SignUp";
import SignIn from "../components/SignIn";

const authRouter = [
  {
    path: "/",
    element: <SignUp />,
  },
  {
    path:"/signin",
    element:<SignIn/>
  }
];

export default authRouter;
