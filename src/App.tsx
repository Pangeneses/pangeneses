import { Routes, Route } from "react-router";

import LandingPage from "./pages/landing/landing.page";
import Project001Page from "./pages/project001/project001.page";
import Project002Page from "./pages/project002/project002.page";
import Project003Page from "./pages/project003/project003.page";
import Project004Page from "./pages/project004/project004.page";
import Project005Page from "./pages/project005/project005.page";
import Project006Page from "./pages/project006/project006.page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/projects/one" element={<Project001Page />} />
      <Route path="/projects/two" element={<Project002Page />} />
      <Route path="/projects/three" element={<Project003Page />} />
      <Route path="/projects/four" element={<Project004Page />} />
      <Route path="/projects/five" element={<Project005Page />} />
      <Route path="/projects/six" element={<Project006Page />} />
    </Routes>
  );
}

export default App;
