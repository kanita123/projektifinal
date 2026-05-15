import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPost, deleteComment } from "../../slices/postsSlice";
import { Link, useParams } from "react-router-dom";
import PostItem from "../posts/PostItem";
import CommentForm from "./CommentForm";
import CommentItem from "./CommentItem";

const Post = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { post } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPost(id));
  }, [dispatch, id]);

  const handleDeleteComment = (postId, commentId) => {
    dispatch(deleteComment({ postId, commentId }));
  };

  return (
    <div>
      <Link to="/posts" className="btn">
        Back To Posts
      </Link>

      {post && (
        <>
          <PostItem post={post} showActions={false} />
          <CommentForm postId={post._id} />

          <div className="comments">
            {post.comments?.map((comment) => (
              <CommentItem
                key={comment._id}
                comment={comment}
                postId={post._id}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Post;
