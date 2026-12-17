import { Routes, Route } from "react-router";
import Header from "./components/reusable/Header.jsx";
import Home from "./components/Home.jsx";
import Destination from "./components/Destination.jsx";
import Crew from "./components/Crew.jsx";
import Technology from "./components/Technology.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Header />}>
        <Route index elemen={<Home />} />
        <Route elemen={<Destination />} />
        <Route elemen={<Crew />} />
        <Route elemen={<Technology />} />
      </Route>
    </Routes>
  );
}

export default App;
