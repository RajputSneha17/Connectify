import Footer from "./layout/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login/Login";
import ChatBox from "./pages/ChatBox/ChatBox";
import Connections from "./pages/Connections/Connections";
import CreatePost from "./pages/CreatePost/CreatePost";
import Discover from "./pages/Discover/Discover";
import Message from "./pages/Message/Message";
import Profile from "./pages/Profile/Profile";
import { useUser } from "@clerk/clerk-react";
import Home from "./pages/Home/Home";

const App = () => {
  const { user } = useUser();
  return (
    <>
      <BrowserRouter>
        {/* <Navbar/>
    <Sidebar/> */}
        <Routes>
          <Route path="/" element={!user ? <Login /> : <Home />}>
            <Route path="messages/:userId" element={<ChatBox />} />
            <Route path="connections" element={<Connections />} />
            <Route path="create-post" element={<CreatePost />} />
            <Route path="discover" element={<Discover />} />
            <Route index element={<Home />} />
            <Route path="messages" element={<Message />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/:profileId" element={<Profile />} />
          </Route>
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
