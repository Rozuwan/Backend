import { Route, Routes } from "react-router-dom";
import CreatePost from "./pages/CreatePost";
import UserFeed from "./pages/UserFeed";

const App = () => {
  return (
    <Routes>
      <Route path="/create-post" element={<CreatePost />} />
      <Route path="/feed" element={<UserFeed />} />
    </Routes>
  );
};

export default App;
