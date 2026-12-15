import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Routes,
} from "react-router-dom";
import UserRegister from "./components/UserRegister.jsx";
import UserLogin from "./components/UserLogin.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import User from "./pages/User.jsx";
import UserEdit from "./components/UserEdit.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="/user/register" element={<UserRegister />} />
      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="user/all" element = {<User/>}/>
        <Route path="user/edit/:userId" element={<UserEdit />} />
      </Route>
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <RouterProvider router={router}></RouterProvider>
  </AuthProvider>,
);
