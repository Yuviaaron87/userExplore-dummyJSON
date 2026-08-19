import {
    Route,
    Routes,
} from "react-router";

import MainLayout from "../layout/MainLayout";

import Home from "../pages/home/Home";
import Users from "../pages/users/Users";
import UserDetails from "../pages/users/UserDetails";
import NotFound from "../pages/notFound/NotFound";

import ScrollToTop from "../components/ScrollToTop";

import { ROUTES } from "../constants/route";

const AppRoutes = () => {
    return (
        <>
        
        <ScrollToTop />

        <Routes>
            <Route element={<MainLayout />}>
                <Route
                    path={ROUTES.HOME}
                    element={<Home />}
                />

                <Route
                    path={ROUTES.USERS}
                    element={<Users />}
                />

                <Route
                    path={ROUTES.USER_DETAILS}
                    element={<UserDetails />}
                />
            </Route>

            <Route
                path="*"
                element={<NotFound />}
            />
        </Routes>
        </>
    );
};

export default AppRoutes;