import { useEffect, useState } from "react";
import axios from "axios";
import Comment from "./Comment";

function Comments() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios
      .get("https://comment-to-ticket-triage.onrender.com/comments")
      .then((res) => {
        console.log(res.data);
        setComments(res.data);
      });
  }, []);

  return (
    <>
      {comments.length === 0 ? (
        "There are no comments yet"
      ) : (
        <div id="comments">
          {comments.map((comment) => {
            return <Comment comment={comment} />;
          })}
        </div>
      )}
    </>
  );
}

export default Comments;
