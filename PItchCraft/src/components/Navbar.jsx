import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/authcontext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Navbar = () => {
  const { currentUser, userLoggedIn } = useAuth();
  const [language, setLanguage] = useState('en');

  const content = {
    en: {
      title: "🚀 PitchCraft",
      dashboard: "Dashboard",
      createPitch: "Create Pitch",
      login: "Login",
      signUp: "Sign Up",
      logout: "Logout"
    },
    ur: {
      title: "🚀 PitchCraft",
      dashboard: "Dashboard",
      createPitch: "Pitch Banayein",
      login: "Login",
      signUp: "Sign Up",
      logout: "Logout"
    }
  };

  const t = content[language];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Successfully signed out!");
    } catch (error) {
      console.error("Error signing out:", error);
      toast.error("Error signing out");
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="glass-panel"
      style={{ 
        position: 'sticky',
        top: 0,
        zIndex: 100,
        margin: '0',
        borderRadius: '0',
        padding: '1rem 2rem',
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <Link to="/" style={{ 
        textDecoration: 'none', 
        fontSize: '1.5rem',
        fontWeight: 'bold'
      }} className="text-gradient">
        {t.title}
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        {userLoggedIn ? (
          <>
            <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '500' }}>
              {t.dashboard}
            </Link>
            <Link to="/create-pitch" className="btn-create-pitch" style={{ textDecoration: 'none', color: 'white', fontWeight: '500' }}>
              {t.createPitch}
            </Link>
            <span style={{ color: 'var(--primary)', fontWeight: '600' }}>
              {currentUser?.displayName || currentUser?.email}
            </span>
            <button
              onClick={handleLogout}
              className="btn-secondary"
            >
              {t.logout}
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '500' }}>
              {t.login}
            </Link>
            <Link to="/signup" className="btn-primary">
              {t.signUp}
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;