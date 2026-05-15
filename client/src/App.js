import React, { Fragment, useEffect } from "react";
import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Landing from "./components/layout/Landing";
import "./App.css";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import store from "./store";
import Alert from "./components/layout/Alert";
import setAuthToken from "./utils/setAuthToken";
import { loadUser } from "./slices/authSlice";
import Profile from "./components/profile/Profile";
import Profiles from "./components/profiles/Profiles";
import Dashboard from "./components/layout/Dashboard";
import PrivateRouting from "./components/routing/PrivateRouting";
import CreateProfile from "./components/profile-forms/CreateProfile";
import CreateExperience from "./components/profile-forms/CreateExperience";
import EditProfile from "./components/profile-forms/EditProfile";
import CreateEducation from "./components/profile-forms/CreateEducation"; // ✅ kjo u shtua
import Posts from "./components/posts/Posts";
import Post from "./components/post/Post";

// ✅ vendos token nëse ekziston
if (localStorage.token) {
  setAuthToken(localStorage.token);
} else {
  setAuthToken(null);
}

const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  return (
    <Provider store={store}>
      <Router>
        <Fragment>
          <Navbar />
          <Alert />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/profiles" element={<Profiles />} />

            {/* Protected Routes */}
            <Route element={<PrivateRouting />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-profile" element={<CreateProfile />} />
              <Route path="/edit-profile" element={<EditProfile />} />
              <Route path="/add-experience" element={<CreateExperience />} />
              <Route path="/add-education" element={<CreateEducation />} />{" "}
              {/* ✅ kjo u shtua */}
              <Route path="/posts" element={<Posts />} />
              <Route path="/posts/:id" element={<Post />} />
            </Route>
          </Routes>
        </Fragment>
      </Router>
    </Provider>
  );
};

export default App;
