import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Feed from "./pages/Feed";
import Createpost from "./pages/Createpost";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/createpost" element={<Createpost />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </Router>
  );
}
