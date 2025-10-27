import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Header = () => {

    const {user, logout} = useAuth()
  return (
    <div className=' '>
        <nav>
        <Link to="/">Home</Link>
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        {user && (
          <>
            <Link to={`/${user.role}/profile`}>Profile</Link>
            <button onClick={logout()}>
              Logout
            </button>
          </>
        )}
      </nav>
    </div>
  );
};

export default  Header;