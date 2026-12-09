import { Route, Routes } from "react-router-dom";
import CreatePost from "./pages/CreatePost";

const App = () => {
  return (
    <Routes>
      <Route path="/create-post" element={<CreatePost />} />
      
    </Routes>
  );
};

export default App;
