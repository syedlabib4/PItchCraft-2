import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authcontext";
import { getPitchById } from "../services/firestoreService";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const PitchDisplay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [pitch, setPitch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPitch();
  }, [id]);

  const loadPitch = async () => {
    try {
      setLoading(true);
      if (!id) {
        toast.error("Invalid pitch ID");
        navigate("/");
        return;
      }
      
      const localPitches = JSON.parse(localStorage.getItem('userPitches') || '[]');
      const localPitch = localPitches.find(pitch => pitch.id === id);
      
      if (localPitch) {
        if (localPitch.userId !== currentUser.uid) {
          toast.error("You don't have access to this pitch");
          navigate("/");
          return;
        }
        setPitch(localPitch);
        setLoading(false);
        return;
      }
      
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout')), 3000)
      );
      
      const pitchPromise = getPitchById(id);
      const foundPitch = await Promise.race([pitchPromise, timeoutPromise]);
      
      if (foundPitch) {
        if (foundPitch.userId !== currentUser.uid) {
          toast.error("You don't have access to this pitch");
          navigate("/");
          return;
        }
        setPitch(foundPitch);
      } else {
        toast.error("Pitch not found. It may have been deleted.");
        navigate("/");
      }
    } catch (error) {
      if (error.message.includes('Timeout')) {
        toast.error("Loading timed out. Please try again.");
      } else {
        toast.error("Failed to load pitch. Please try again.");
      }
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
        <h2 style={{ mt: '20px', color: 'var(--text-main)' }}>Loading Pitch...</h2>
      </div>
    );
  }

  if (!pitch) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>😕</div>
        <h2 style={{ color: 'var(--text-main)' }}>Pitch Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
          The pitch you're looking for doesn't exist or has been deleted.
        </p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Go to Dashboard
        </button>
      </div>
    );
  }

  const renderSection = (title, field) => (
    <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-main)', fontWeight: '600' }}>
        {title}
      </h3>
      <p style={{ margin: 0, lineHeight: '1.6', color: 'var(--text-muted)', fontSize: '1rem' }}>
        {pitch[field]}
      </p>
    </motion.div>
  );

  return (
    <motion.div 
      initial="hidden" animate="visible" variants={containerVariants}
      style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto', minHeight: '100vh' }}
    >
      <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => navigate('/')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          ← Back
        </button>
        
        <div style={{ textAlign: 'center', flex: 1, padding: '0 1rem' }}>
          <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }} className="text-gradient">
            {pitch.startupName}
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', margin: 0, fontStyle: 'italic' }}>
            "{pitch.tagline}"
          </p>
        </div>
        
        <div style={{ width: '80px' }}></div>
      </motion.div>

      {renderSection("🎯 Elevator Pitch", "elevatorPitch")}
      {renderSection("⚠️ Problem Statement", "problemStatement")}
      {renderSection("✅ Solution Statement", "solutionStatement")}
      {renderSection("👥 Target Audience", "targetAudience")}
      {renderSection("⭐ Unique Value Proposition", "uniqueValueProposition")}

    </motion.div>
  );
};

export default PitchDisplay;
