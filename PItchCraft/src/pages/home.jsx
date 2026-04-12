import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/authcontext";
import { getUserPitches } from "../services/firestoreService";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Home = () => {
  const { currentUser, userLoggedIn } = useAuth();
  const [pitches, setPitches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('en');
  const location = useLocation();
  const content = {
    en: {
      title: "PitchCraft",
      subtitle: "Your AI Startup Partner",
      welcome: "Welcome to",
      description: "Transform your startup ideas into professional pitches with AI",
      createPitch: "Create New Pitch",
      myPitches: "My Pitches",
      noPitches: "No pitches yet",
      createFirst: "Create your first pitch to get started!",
      viewDetails: "View Details",
      features: {
        title: "Platform Features",
        ai: "AI-powered Generation",
        aiDesc: "Generate professional pitches instantly",
        templates: "Professional Templates", 
        templatesDesc: "Multiple tones and styles available",
        save: "Save & Manage",
        saveDesc: "Access your pitches anytime, anywhere",
        export: "Export to PDF",
        exportDesc: "Download and share your pitches"
      }
    },
    ur: {
      title: "PitchCraft",
      subtitle: "Aapka AI Startup Partner",
      welcome: "Welcome to",
      description: "AI ke saath apne startup ideas ko professional pitches mein badlein",
      createPitch: "Naya Pitch Banayein",
      myPitches: "Mere Pitches",
      noPitches: "Abhi tak koi pitch nahi",
      createFirst: "Shuru karne ke liye apna pehla pitch banayein!",
      viewDetails: "Details Dekhein",
      features: {
        title: "Platform Features",
        ai: "AI-powered Generation",
        aiDesc: "Professional pitches instantly generate karein",
        templates: "Professional Templates",
        templatesDesc: "Multiple tones aur styles available",
        save: "Save & Manage",
        saveDesc: "Apne pitches ko kabhi bhi access karein",
        export: "Export to PDF",
        exportDesc: "Download aur share karein"
      }
    }
  };

  const t = content[language];
  const formatDate = (dateField) => {
    if (!dateField) return 'Recently';
    try {
      if (dateField.toDate) {
        return new Date(dateField.toDate()).toLocaleDateString();
      }
      return new Date(dateField).toLocaleDateString();
    } catch (error) {
      return 'Recently';
    }
  };

  const fetchPitches = async () => {
    if (!userLoggedIn || !currentUser) {
      setPitches([]);
      setLoading(false);
      return;
    }

    try {
      const localPitches = JSON.parse(localStorage.getItem('userPitches') || '[]');
      const userLocalPitches = localPitches.filter(pitch => pitch.userId === currentUser.uid);
      
      let firebasePitches = [];
      try {
        const pitchesPromise = getUserPitches(currentUser.uid);
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Firebase timeout')), 2000)
        );
        firebasePitches = await Promise.race([pitchesPromise, timeoutPromise]);
      } catch (firebaseError) {
        console.warn("⚠️ Firebase fetch failed");
      }
      
      const allPitches = [...userLocalPitches, ...firebasePitches];
      const uniquePitches = allPitches.filter((pitch, index, self) => 
        index === self.findIndex(p => p.id === pitch.id)
      );
      setPitches(uniquePitches);
      setLoading(false);
      
    } catch (error) {
      setPitches([]);
      setLoading(false);
      toast.error("Failed to load pitches. Please refresh the page.");
    }
  };

  useEffect(() => {
    fetchPitches();
  }, [userLoggedIn, currentUser]);

  useEffect(() => {
    if (location.state?.refresh) {
      setTimeout(() => {
        fetchPitches();
      }, 500);
    }
  }, [location.state]);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
        <h2 style={{ marginTop: '20px', color: 'var(--text-main)' }}>Loading Dashboard...</h2>
      </div>
    );
  }

  if (!userLoggedIn) {
    return (
      <div style={{ padding: '40px 20px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          className="glass-panel"
          style={{ maxWidth: '800px', width: '100%', padding: '3rem', textAlign: 'center' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className={language === 'en' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setLanguage('en')}
              style={{ padding: '6px 12px', marginRight: '10px', fontSize: '0.875rem' }}
            >
              English
            </button>
            <button 
              className={language === 'ur' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setLanguage('ur')}
              style={{ padding: '6px 12px', fontSize: '0.875rem' }}
            >
              Rom Urdu
            </button>
          </div>

          <motion.h1 variants={itemVariants} style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
            {t.welcome} <span className="text-gradient">{t.title}</span> 🚀
          </motion.h1>
          
          <motion.h2 variants={itemVariants} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 400 }}>
            {t.subtitle}
          </motion.h2>
          
          <motion.p variants={itemVariants} style={{ fontSize: '1.125rem', marginBottom: '2.5rem' }}>
            {t.description}
          </motion.p>
          
          <motion.div variants={itemVariants} style={{ margin: '2rem 0', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link className="btn-primary" to="/login" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Login
            </Link>
            <Link className="btn-primary" to="/signup" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
              Sign Up
            </Link>
          </motion.div>

          <motion.div variants={containerVariants} style={{ marginTop: '4rem', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              ✨ {t.features.title}
            </h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '1.5rem' 
            }}>
              {[
                { icon: "🚀", title: t.features.ai, desc: t.features.aiDesc },
                { icon: "📝", title: t.features.templates, desc: t.features.templatesDesc },
                { icon: "💾", title: t.features.save, desc: t.features.saveDesc },
                { icon: "📄", title: t.features.export, desc: t.features.exportDesc }
              ].map((feature, idx) => (
                <motion.div key={idx} variants={itemVariants} className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{feature.icon}</div>
                  <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{feature.title}</strong>
                  <p style={{ margin: '0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants}
      style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh' }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button 
          className={language === 'en' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setLanguage('en')}
          style={{ padding: '6px 12px', marginRight: '5px', fontSize: '0.875rem' }}
        >
          EN
        </button>
        <button 
           className={language === 'ur' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setLanguage('ur')}
          style={{ padding: '6px 12px', fontSize: '0.875rem' }}
        >
          UR
        </button>
      </div>

      <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Dashboard
        </h1>
        <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)' }}>
          Welcome back, <span style={{ color: 'var(--primary)' }}>{currentUser?.displayName || currentUser?.email}</span>!
        </p>
      </motion.div>
      
      <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <Link to="/create-pitch" className="btn-create-pitch" style={{ fontSize: '1.25rem', padding: '1rem 2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
           {t.createPitch}
        </Link>
      </motion.div>

      <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.75rem', margin: 0 }}>
          {t.myPitches} ({pitches.length})
        </h2>
      </motion.div>
      
      {pitches.length === 0 ? (
        <motion.div variants={itemVariants} className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📝</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.noPitches}</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{t.createFirst}</p>
          <Link to="/create-pitch" className="btn-create-pitch" style={{ textDecoration: 'none' }}>
            + {t.createPitch}
          </Link>
        </motion.div>
      ) : (
        <motion.div 
          variants={containerVariants}
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
            gap: '1.5rem'
          }}
        >
          {pitches.map((pitch) => (
            <motion.div 
              key={pitch.id} 
              variants={itemVariants}
              className="glass-card" 
              style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                {pitch.startupName}
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5', flex: 1 }}>
                {pitch.tagline}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {formatDate(pitch.createdAt)}
                </span>
                <Link 
                  to={`/pitch/${pitch.id}`} 
                  onClick={(e) => {
                    if (!pitch.id) {
                      e.preventDefault();
                      toast.error("Invalid pitch ID");
                    }
                  }}
                  style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.9rem' }}
                >
                  {t.viewDetails} →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Home;
