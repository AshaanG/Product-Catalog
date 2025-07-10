import Error404Page from "../pages/Error404Page";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";

export const NavigationConfig = [
  {
    title: "Home",
    path: "/",
    element: <HomePage />,
    isProtected: true,
  },
  {
    title: "Login",
    path: "/login",
    element: <LoginPage />,
    isProtected: false,
  },
  {
    title: "404",
    path: "/*",
    element: <Error404Page />,
    isProtected: false,
  }
];
