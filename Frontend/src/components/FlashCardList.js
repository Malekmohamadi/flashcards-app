import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";
import { isLoggedIn, logout, getToken } from "../utils/auth";

function FlashCardList() {
  const [flashcards, setFlashcards] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/");
    } else {
      fetchFlashcards();
    }
  }, []);

  const fetchFlashcards = async () => {
    try {
      const res = await api.get("/flashcards/", {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setFlashcards(res.data);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        logout();
        navigate("/");
      }
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/flashcard/${id}/`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      fetchFlashcards();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (id) => {
    navigate(`/flashcards/edit/${id}`);
  };

  const handleAddNew = () => {
    navigate("/flashcards/new");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-extrabold text-purple-700 drop-shadow-lg">
            My FlashCards
          </h2>
          <div className="flex gap-3">
            <button
              onClick={handleAddNew}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg transform transition hover:scale-105"
            >
              + New
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg transform transition hover:scale-105"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {flashcards.map((fc) => (
            <div
              key={fc.id}
              className="bg-white p-5 rounded-3xl shadow-2xl flex flex-col justify-between transform transition hover:scale-105 hover:shadow-2xl"
            >
              <div>
                <p className="text-lg font-bold text-purple-800 mb-2">
                  {fc.question}
                </p>
                <p className="text-gray-700">{fc.answer}</p>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => handleEdit(fc.id)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-full shadow-md"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(fc.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full shadow-md"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FlashCardList;
