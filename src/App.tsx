import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ScrollToTop from "./components/shared/ScrollToTop";

const Home = lazy(() =>
  import("./pages/Home").then((module) => ({ default: module.Home }))
);

const ProjectDetails = lazy(() =>
  import("./pages/ProjectDetails").then((module) => ({
    default: module.ProjectDetails,
  }))
);

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project-details/:slug" element={<ProjectDetails />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;