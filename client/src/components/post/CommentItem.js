import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteComment } from "../../slices/postsSlice";

const CommentItem = ({ comment, postId }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      dispatch(deleteComment({ postId, commentId: comment._id }));
    }
  };

  return (
    <div className="comments">
      <div className="post bg-white p-1 my-1">
        <div>
          <Link to={`/profile/${comment.user._id}`}>
            <img className="round-img" src={comment.avatar} alt="" />
            <h4>{comment.name}</h4>
          </Link>
        </div>
        <div>
          <p className="my-1">{comment.text}</p>
          <p className="post-date">{new Date(comment.date).toLocaleString()}</p>
          <button onClick={handleDelete} className="btn btn-danger">
            <i className="fas fa-times"></i> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentItem;
