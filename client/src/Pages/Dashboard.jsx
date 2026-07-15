import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // New States
  const [showForm, setShowForm] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {

    try {

      const res = await API.get("/notes");

      setNotes(res.data.notes);

    } catch (error) {

      if (error.response?.status === 401) {

        logout();
        navigate("/login");

      }

    } finally {

      setLoading(false);

    }

  };



  const handleSearch = async (value) => {

    setSearch(value);

    if (value.trim() === "") {

      fetchNotes();
      return;

    }

    try {

      const res = await API.get(
        `/notes/search?keyword=${encodeURIComponent(value)}`
      );

      setNotes(res.data.notes);

    } catch (error) {

      console.log(error);

    }

  };



  const handleAddOrUpdate = async (noteData) => {

    try {

      if (selectedNote) {

        await API.put(
          `/notes/update/${selectedNote._id}`,
          noteData
        );

      } else {

        await API.post(
          "/notes/add",
          noteData
        );

      }

      fetchNotes();

      setShowForm(false);

      setSelectedNote(null);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Operation Failed"
      );

    }

  };



  const handleEdit = (note) => {

    setSelectedNote(note);

    setShowForm(true);

  };



  const handleCancel = () => {

    setShowForm(false);

    setSelectedNote(null);

  };



  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(
        `/notes/delete/${id}`
      );

      fetchNotes();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Delete Failed"
      );

    }

  };



  if (loading) {

    return (

      <div className="loading">

        ✨ Loading Notes...

      </div>

    );

  }
    return (
    <div className="dashboard">

      <Navbar />

      <div className="dashboard-container">

        {showForm ? (

          <NoteForm
            onSubmit={handleAddOrUpdate}
            onCancel={handleCancel}
            initialData={selectedNote}
          />

        ) : (

          <>

            <div className="dashboard-header">

              <div className="dashboard-title">

                <h1>📝 My Notes</h1>

                <p>
                  {notes.length} Notes Available ✨
                </p>

              </div>

              <button
                className="add-btn"
                onClick={() => {
                  setSelectedNote(null);
                  setShowForm(true);
                }}
              >
                + Add Note
              </button>

            </div>

            <div className="search-box">

              <input
                type="text"
                placeholder="🔍 Search your notes..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />

            </div>

            {notes.length === 0 ? (

              <div className="empty-state">

                <h2>📭 No Notes Found</h2>

                <p>
                  Create your first note by clicking Add Note 💜
                </p>

              </div>

            ) : (

              <div className="notes-grid">

                {notes.map((note) => (

                  <NoteCard
                    key={note._id}
                    note={note}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />

                ))}

              </div>

            )}

          </>

        )}

      </div>

    </div>
  );

}

export default Dashboard;