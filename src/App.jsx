
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import Gallery from "./components/Gallery/Gallery";
import JoinSection from "./components/JoinSection/JoinSection";

import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import NewPassword from "./pages/NewPassword/NewPassword";
import Profile from "./pages/Profile/Profile";
import Feed from "./pages/Feed/Feed";
import Friends from "./pages/Friends/Friends";
import Search from "./pages/Search/Search";
import Explore from "./pages/Explore/Explore";
import Settings from "./pages/Settings/Settings";
import NotFound from "./pages/NotFound/NotFound";
import Notifications from "./pages/Notifications/Notifications";
import Messages from "./pages/Messages/Messages";
function Home() {
  return (
    <>
      <Header />
      <Main />
      <Gallery />
      <JoinSection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/new-password" element={<NewPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/friends" element={<Friends />} />
       <Route path="/search" element={<Search />} />
       <Route path="/explore" element={<Explore />} />
       <Route path="/settings" element={<Settings />} />
        <Route path="/messages" element={<Messages />} />
       <Route path="/notifications" element={<Notifications />} />
       <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
