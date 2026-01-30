import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Notes from "./pages/Notes";
import AddNote from "./pages/AddNote";
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Notes />} />
            <Route path="/add" element={<AddNote />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
