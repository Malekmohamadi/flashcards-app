import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "./api";
import { getToken } from "../utils/auth";

function FlashCardForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    if (id) {
      fetchFlashCard();
    }
  }, [id]);

  const fetchFlashCard = async () => {
    try {
      const res = await api.get(`/flashcards/`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const fc = res.data.find((f) => f.id === parseInt(id));
      if (fc) {
        setQuestion(fc.question);
        setAnswer(fc.answer);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(
          `/flashcard/${id}/`,
          { question, answer },
          { headers: { Authorization: `Bearer ${getToken()}` } }
        );
      } else {
        await api.post(
          "/flashcards/",
          { question, answer },
          { headers: { Authorization: `Bearer ${getToken()}` } }
        );
      }
      navigate("/flashcards");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-purple-700 drop-shadow-md">
          {id ? "Edit FlashCard" : "Add FlashCard"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full px-5 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm"
            required
          />
          <input
            type="text"
            placeholder="Answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full px-5 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-full font-semibold shadow-lg hover:scale-105 transform transition"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}

export default FlashCardForm;
