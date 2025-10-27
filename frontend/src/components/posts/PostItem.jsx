// Simple PostItem component
const PostItem = ({ post }) => (
  <div style={{border: '1px solid #eee', margin: '1rem 0', padding: '1rem'}}>
    <h2 style={{margin: 0}}>{post.title}</h2>
    <p>{post.content}</p>
    <small>By {post.author?.name || 'Unknown'} on {new Date(post.createdAt).toLocaleString()}</small>
  </div>
);

export default PostItem;
