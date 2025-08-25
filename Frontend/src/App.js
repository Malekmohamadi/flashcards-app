import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import FlashCardList from "./components/FlashCardList";
import FlashCardForm from "./components/FlashCardForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/flashcards" element={<FlashCardList />} />
        <Route path="/flashcards/new" element={<FlashCardForm />} />
        <Route path="/flashcard/:id" element={<FlashCardForm />} />
      </Routes>
    </Router>
  );
}

export default App;
