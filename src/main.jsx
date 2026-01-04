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
import ContactEdit from "./components/Contact/ContactEdit";
import ContactDetail from "./components/Contact/ContactDetai";
import CreateAddress from "./components/Contact/Address/CreateAddress";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/register" element={<UserRegister />} />
                    <Route path="/" element={<UserLogin />} />
                </Route>

                {/*  /dashboard */}
                <Route path="/dashboard" element={<DashboardLayout />}>
                    {/* /dashboard/users */}
                    <Route path="users">
                        <Route path="profile" element={<UserProfile />} />
                        <Route path="logout" element={<UserLogout />} />
                    </Route>

                    {/* /dashboard/contacts */}
                    <Route path="contacts">
                        <Route index element={<ContactList />} />

                        {/* /dashboard/contacts/:id */}
                        <Route path=":id">
                            <Route index element={<ContactDetail />} />
                            <Route path="edit" element={<ContactEdit />} />

                            {/* /dashboard/contact/:id/address */}
                            <Route path="address">
                                <Route path="create" element={<CreateAddress />} />
                            </Route>
                        </Route>
                        <Route path="create" element={<CreateContact />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>
);
