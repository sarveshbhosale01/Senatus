import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import IntroPage from "./components/IntroPage";
import MainPage from "./components/MainPage";

// Temporary Home Page (after login)
function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Welcome to SenatusAI</h1>
      <p>Main App Coming Soon...</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/intro" element={<IntroPage />} />
        <Route path="/main" element={<MainPage />} />

      </Routes>
    </Router>
  );
}

export default App;