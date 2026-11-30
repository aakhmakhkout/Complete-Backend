import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Feed from "./pages/Feed";
import Createpost from "./pages/Createpost";
import Home from "./pages/Home";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/createpost" element={<Createpost />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </Router>
  );
}
