import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getPosts, getPost} from '../../slices/postsSlice';
import PostItem from './PostItem';
import PostForm from './PostForm';

const Posts = () => {
    const dispatch = useDispatch();
    const {  loading, error, posts } = useSelector((state) => state.posts);

      
    useEffect(() => {
        dispatch(getPosts());
    }, [dispatch]);

    // Show loading spinner while posts are being fetched
    if (loading) {
        return (
            <div className='container'>
                <div className='spinner'>
                    <div className='loader'></div>
                </div>
            </div>
        );
    }

    return (
        <div className='container'>
            <h1 className='large text-primary'>Posts</h1>
            <p className='lead'><i className='fas fa-user'></i> Welcome to the community</p>
            
            {/* Error message */}
            {error && (
                <div className='alert alert-danger'>{error}</div>
            )}
            
            {/* Post form */}
         <PostForm />
         {posts.map((post) => (
          <PostItem key={post._id} post={post} />
        ))}
        </div>
    );
};

export default Posts