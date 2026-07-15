import { useState, useEffect } from "react";
import "./NoteForm.css";

function NoteForm({ onSubmit, onCancel, initialData }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {

    if (initialData) {

      setTitle(initialData.title || "");
      setDescription(initialData.description || "");

      if (initialData.tags) {
        setTags(initialData.tags.join(", "));
      }

    } else {

      setTitle("");
      setDescription("");
      setTags("");

    }

  }, [initialData]);


  const handleSubmit = (e) => {

    e.preventDefault();


    if (!title.trim() || !description.trim()) {

      alert("Title and description are required");
      return;

    }


    const tagArray = tags
      .split(",")
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);



    onSubmit({

      title: title.trim(),

      description: description.trim(),

      tags: tagArray

    });

  };


  return (

    <div className="note-form-container">

      <form 
        className="note-form"
        onSubmit={handleSubmit}
      >


        <h3>
          {initialData 
            ? "✏️ Edit Note" 
            : "✨ Create New Note"
          }
        </h3>



        <input

          type="text"

          placeholder="Note title"

          value={title}

          onChange={(e)=>setTitle(e.target.value)}

          className="form-input"

        />



        <textarea

          placeholder="Write your note..."

          value={description}

          onChange={(e)=>setDescription(e.target.value)}

          className="form-textarea"

          rows="6"

        />



        <input

          type="text"

          placeholder="Tags (example: work, study)"

          value={tags}

          onChange={(e)=>setTags(e.target.value)}

          className="form-input"

        />



        <div className="form-actions">


          <button
            type="submit"
            className="submit-btn"
          >

            {initialData 
              ? "💾 Update Note" 
              : "➕ Add Note"
            }

          </button>



          <button

            type="button"

            onClick={onCancel}

            className="cancel-btn"

          >

            ❌ Cancel

          </button>


        </div>


      </form>


    </div>

  );

}


export default NoteForm;