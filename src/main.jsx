import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import UserRegister from "./components/User/UserRegister";
import UserLogin from "./components/User/UserLogin";
import DashboardLayout from "./components/User/DashboardLayout";
import UserProfile from "./components/User/UserProfile";
import UserLogout from "./components/User/UserLogout";
import CreateContact from "./components/Contact/CreateContact";
import ContactList from "./components/Contact/ContactList";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/register" element={<UserRegister />} />
                    <Route path="/login" element={<UserLogin />} />
                </Route>

                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route path="users">
                        <Route path="profile" element={<UserProfile />} />
                        <Route path="logout" element={<UserLogout />} />
                    </Route>

                    <Route path="contacts">
                        <Route index element={<ContactList />} />
                        <Route path="create" element={<CreateContact />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>
);
