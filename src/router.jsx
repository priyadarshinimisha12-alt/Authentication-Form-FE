import {createBrowserRouter} from "react-router-dom";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/profile";

const router  = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                path: 'dashboard',
                Component : Dashboard
            },
            {
                path: 'login',
                Component : Login
            },
            {
                path: 'register',
                Component : Register
            },
            {
                path: 'profile',
                Component : Profile
            }
        ]
    },
    
]);

export default router;