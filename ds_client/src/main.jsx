import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import Layout from "./Layout.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Github, { githubInfoLoader } from "./components/Github/Github.jsx";

import Portfolio from "./components/Portfolio/Portfolio.jsx";
import Gallery from "./components/Portfolio/Gallery.jsx";
import Clock from "./components/Clock/Clock.jsx";
import Weather from "./components/Weather/Weather.jsx";

import Dashboard from "./components/SiteAdmin/Dashboard/Dashboard.jsx";
// import Sidebar from "./components/SiteAdmin/Dashboard/Sidebar.jsx";
import UsersList from "./components/SiteAdmin/Dashboard/UsersList.jsx";
import AdminLogin from "./components/SiteAdmin/AdminLogin.jsx";
// import ResetPassword from "./components/Login/ResetPassword.jsx";
// import UserRegistration from "./components/Login/UserRegistration.jsx";

import ContactMe from "./components/ContactUs/ContactMe.jsx";

import SubscribersList from "./components/SiteAdmin/Dashboard/SubscribersList.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import EditTestimonials from "./components/Testimonials/EditTestimonials.jsx";

function Main() {
  const [user, setUser] = useState(null);

  function handleLogin(user) {
    setUser(user);
  }

  function handleLogout() {
    setUser(null);
    console.log("User logged out successfully");
  }

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about/" element={<About />} />
        <Route loader={githubInfoLoader} path="github" element={<Github />} />
        <Route path="*" element={<div>Not Found</div>} />        
        <Route
          path="dashboard"
          element={
            <Dashboard
              onLogin={handleLogin}
              onLogout={handleLogout}
              user={user}
            />
          }
        />
        <Route path="/UsersList" element={<UsersList />} />
        <Route path="/SubscribersList" element={<SubscribersList />} />
        <Route
          path="admin-login/"
          element={<AdminLogin onLogin={handleLogin} user={user} />}
        />       
        <Route path="contact" element={<ContactMe />} />
        <Route path="portfolio/" element={<Portfolio />} />
        <Route path="gallery/" element={<Gallery />} />
        <Route path="testimonials/" element={<Testimonials />} />
        <Route path="clock/" element={<Clock />} />
        <Route path="weather/" element={<Weather />} />
        <Route path="edittestimonials" element={<EditTestimonials />} />
      </Route>,
    ),
  );

  return (
    <React.StrictMode>
      <RouterProvider router={router}></RouterProvider>
    </React.StrictMode>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Main />);
