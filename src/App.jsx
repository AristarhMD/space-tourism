import { Routes, Route } from "react-router";
import StaticPage from "./components/reusable/StaticPage.jsx";
import Home from "./components/Home.jsx";
import Destination from "./components/Destination.jsx";
import Crew from "./components/Crew.jsx";
import Technology from "./components/Technology.jsx";

function App() {
  return (
    <Routes>
      <Route element={<StaticPage />}>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/crew" element={<Crew />} />
        <Route path="/technology" element={<Technology />} />
      </Route>
    </Routes>
  );
}

export default App;
