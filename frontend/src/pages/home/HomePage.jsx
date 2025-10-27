import { useAuth } from "../../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth(); // to check if someone is logged in
  // const { data, isLoading, error } = useUsers(!!user);

  // if (error) {
  //   const message =
  //     error.response?.status === 403
  //       ? "Access denied. Please log in."
  //       : error.message || "Something went wrong.";
  //   return <h1>{message}</h1>;
  // }

  return (
    <div>
      <h1>Header</h1>
      
     {user ? (
        <div>
          <h2>Welcome, {user.name}!</h2>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
        </div>
      ) : (
        <p>Welcome, guest! Please login or register to see your profile.</p>
      )}

    </div>
  );
};

export default HomePage;
