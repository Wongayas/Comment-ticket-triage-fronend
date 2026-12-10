import axios from "axios";
import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import Ticket from "./Ticket";
import Comment from "./Comment";

function SubmissionForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const commentConstruct = {
      title: title,
      comment: description,
    };
    try {
      const response = await axios.post(
        "https://comment-to-ticket-triage.onrender.com/comments",
        commentConstruct,
      );
      const result = response.data;
      setResult(result);
      console.log(result);
    } catch (error) {
      console.error("Failed to submit comment:", error);
    }
  };

  return (
    <>
      <div id="comment-form">
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              type="text"
              value={title}
              onChange={(event) => {
                const inputTitle = event.target.value;
                setTitle(inputTitle);
              }}
            />
          </label>
          <label>
            Description
            <textarea
              type="text"
              value={description}
              onChange={(event) => {
                const inputDescription = event.target.value;
                setDescription(inputDescription);
              }}
            />
          </label>
          <button type="submit">
            Submit
            <IoIosArrowForward />
          </button>
        </form>
      </div>
      {result &&
        ("priority" in result ? (
          <div>
            <h2>Ticket</h2>
            <Ticket ticket={result} />
          </div>
        ) : (
          <div>
            <h2>Comment</h2>
            <Comment comment={result} />
          </div>
        ))}
    </>
  );
}

export default SubmissionForm;
