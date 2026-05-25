import { Link } from "react-router";
import { usePuterStore } from "~/lib/puter";

const Navbar = () => {
  const { auth } = usePuterStore();

  const handleLogout = async () => {
    try {
      // logout from puter
      await (auth as any).signOut();

      // redirect to auth page
      window.location.href = "/auth";
    } catch (error) {
      console.log("Logout Error:", error);
    }
  };

  return (
    <nav className="navbar flex items-center justify-between">
      <Link to="/">
        <p className="text-2xl font-bold text-gradient">RESUMIND</p>
      </Link>

      <div className="flex items-center gap-4">
        <Link to="/upload" className="primary-button w-fit">
          Upload Resume
        </Link>

        {auth.isAuthenticated && (
          <button onClick={handleLogout} className="primary-button w-fit">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
