const PostList = ({ posts, onSelect }) => (
  <div>
    {posts && posts.length > 0 ? (
      posts.map(post => (
        <div key={post.id} style={{border: '1px solid #eee', margin: '1rem 0', padding: '1rem'}}>
          <h2 style={{margin: 0}}>{post.title}</h2>
          <p>{post.content}</p>
          <button onClick={() => onSelect && onSelect(post)}>View Details</button>
        </div>
      ))
    ) : (
      <p>No posts found.</p>
    )}
  </div>
);

export default PostList;