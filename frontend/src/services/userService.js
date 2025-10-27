// services/userService.js
import api from './api';

export const getUsers = async () => {
  const { data } = await api.get('/users');
  return data;
}

// export const getCurrentUser  = async ()=>{
//   const {data} = await api.get('/me')
//   return data;
// }

export const deleteUser = async (userId)=>{
  try {
    const res = api.then(()=>api.delete('/users', userId))
    return res.data
  } catch (err) {
    console.log(err)
  }
}