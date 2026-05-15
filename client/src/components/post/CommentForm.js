import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addComment } from '../../slices/postsSlice';

const CommentForm = ({ postId }) => {
  const dispatch = useDispatch();
  const [text, setText] = useState('');

const onSubmit = (e) => {
  e.preventDefault();
  dispatch(addComment({ postId, formData: { text } }));
  setText('');
}
  return (
    <div className='post-form'>
        <div className='bg-primary p-1'> <h3>Leave a Comment</h3>
        </div>
          <form>
            <textarea name='text' cols='30' rows='5' placeholder='Create a comment' value={text} onChange={(e) => setText(e.target.value)}></textarea>
            <button type='submit' className='btn btn-dark my-1' onClick={onSubmit}> Submit</button>
          </form>
    </div>
  )
}

export default CommentForm