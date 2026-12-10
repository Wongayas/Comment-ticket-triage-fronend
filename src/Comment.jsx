function Comment({ comment }) {
  return (
    <div id="comment">
      <h3>
        {comment.id}. {comment.title}
      </h3>
      <p>{comment.comment}</p>
    </div>
  );
}

export default Comment;
