// Simple CommentForm component
import { useState } from 'react';

const CommentForm = ({ onSubmit }) => {
  const [text, setText] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (text.trim()) {
      onSubmit(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{marginTop: '1rem'}}>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a comment..."
        style={{width: '80%', padding: '0.5rem'}}
      />
      <button type="submit" style={{padding: '0.5rem 1rem', marginLeft: '0.5rem'}}>Send</button>
    </form>
  );
};

export default CommentForm;
