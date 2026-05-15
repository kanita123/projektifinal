import { useDispatch, useSelector } from "react-redux";
import { addLike, removeLike, deletePost } from '../../slices/postsSlice';
import { Link } from "react-router-dom";

const PostItem = ({ post, showActions = true }) => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const { _id, name, avatar, user, likes = [], comments = [], date, text } = post;

  // Check if current user has liked this post
  const isLiked = likes.some(like => like.user === auth.user?._id);
  
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="post bg-white p-1 my-1">
      <div className="post-header">
        <Link to={`/profile/${user}`}>
          <img className="round-img" src={avatar} alt="" />
          <h4>{name}</h4>
        </Link>
      </div>
      <div className="post-body">
        <p className="my-1">{text}</p>
        <p className="post-date">Posted on {formatDate(date)}</p>
        
        {showActions && (
          <div className="post-actions">
            <button
              onClick={() => dispatch(isLiked ? removeLike(_id) : addLike(_id))}
              type="button"
              className={`btn ${isLiked ? 'btn-primary' : 'btn-light'}`}
            >
              <i className="fas fa-thumbs-up"></i>
              {likes.length > 0 && <span> {likes.length}</span>}
            </button>
            
            <Link to={`/posts/${_id}`} className="btn btn-primary">
              Discussion
              {comments.length > 0 && (
                <span className="comment-count"> {comments.length}</span>
              )}
            </Link>
            
            {!auth.loading && auth.user && user === auth.user._id && (
              <button
                onClick={() => dispatch(deletePost(_id))}
                type="button"
                className="btn btn-danger"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostItem;