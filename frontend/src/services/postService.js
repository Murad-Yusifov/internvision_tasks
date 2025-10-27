import api from './api';

export const getPosts = async () => {
  try {
    const { data } = await api.get('/posts');
    // Sort posts by createdAt descending (newest first)
    return data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (err) {
    console.error('Error fetching posts:', err);
    // Fallback mock data for debugging
    return [
      {
        id: 1,
        title: 'Test Post',
        content: 'This is a mock post.',
        author: { name: 'Mock Author' },
        createdAt: new Date().toISOString(),
      },
    ];
  }
};


export const createPost = async (title, content)=>{
  try {
    const res = await api.post('/posts', {title, content})
  return res.data;
    
  } catch (error) {
    console.log(error)
    return error
      
  }
}

export const deletePost = async (postId)=>{
  try {
    const res = await api.delete('/posts', {data:{postId}})

    return res.data
    
  } catch (error) {
    console.log(error)
    return error
    
  }
}