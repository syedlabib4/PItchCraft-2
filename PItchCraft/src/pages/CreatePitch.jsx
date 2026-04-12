import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authcontext";
import { generateStartupPitch } from "../services/geminiService";
import { savePitch } from "../services/firestoreService";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const CreatePitch = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState('en');

  const content = {
    en: {
      title: "Create New Pitch",
      subtitle: "Describe your startup idea",
      placeholder: "Example: A mobile app that helps students find study partners...",
      generate: "Generate Pitch",
      creating: "Creating...",
      cancel: "Cancel",
      back: "← Back to Dashboard"
    },
    ur: {
      title: "Naya Pitch Banayein",
      subtitle: "Apna startup idea describe karein",
      placeholder: "Example: Ek mobile app jo students ko study partners dhundne mein help karta hai...",
      generate: "Pitch Generate Karein",
      creating: "Banaya ja raha hai...",
      cancel: "Cancel",
      back: "← Dashboard pe wapas jayein"
    }
  };

  const t = content[language];

  useEffect(() => {
    if (loading) {
      const safetyTimeout = setTimeout(() => {
        setLoading(false);
        toast.error("Operation timed out. Please try again.");
        navigate("/");
      }, 10000);
      return () => clearTimeout(safetyTimeout);
    }
  }, [loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      toast.error("Please describe your startup idea");
      return;
    }

    setLoading(true);
    try {
      const pitchData = await generateStartupPitch({
        description: description,
        industry: "Technology",
        tone: "professional"
      });
      
      const simplePitch = {
        id: `pitch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: currentUser.uid,
        startupName: pitchData.startupName,
        tagline: pitchData.tagline,
        elevatorPitch: pitchData.elevatorPitch,
        problemStatement: pitchData.problemStatement,
        solutionStatement: pitchData.solutionStatement,
        targetAudience: pitchData.targetAudience,
        uniqueValueProposition: pitchData.uniqueValueProposition,
        industry: "Technology",
        tone: "professional",
        description: description,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      const existingPitches = JSON.parse(localStorage.getItem('userPitches') || '[]');
      existingPitches.push(simplePitch);
      localStorage.setItem('userPitches', JSON.stringify(existingPitches));
      
      toast.success("Pitch created successfully!");
      navigate("/", { replace: true, state: { refresh: true } });
      
    } catch (error) {
      toast.error("Failed to generate pitch. Please try again.");
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  };

  if (loading) {
    return (
      <motion.div 
        className="glass-panel"
        initial="hidden" animate="visible" exit="exit" variants={containerVariants}
        style={{ maxWidth: '600px', margin: '100px auto', padding: '3rem', textAlign: 'center' }}
      >
        <div className="loading-spinner"></div>
        <h2 style={{ mt: '1rem', color: 'var(--text-main)', fontSize: '1.5rem' }}>Creating Your Pitch...</h2>
        <p style={{ color: 'var(--text-muted)', mt: '0.5rem' }}>This should only take a moment...</p>
        <button className="btn-secondary" onClick={() => { setLoading(false); navigate("/"); }} style={{ marginTop: '2rem' }}>
          Cancel & Go Back
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial="hidden" animate="visible" variants={containerVariants}
      style={{ maxWidth: '700px', margin: '4rem auto', padding: '2rem' }}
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

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <motion.h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }} className="text-gradient">
          {t.title}
        </motion.h1>
      </div>
      
      <button 
        className="btn-secondary"
        onClick={() => navigate("/")} 
        style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        {t.back}
      </button>

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '2.5rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', marginBottom: '1rem', fontWeight: '600', fontSize: '1.1rem', color: 'var(--text-main)' }}>
            {t.subtitle}
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder={t.placeholder}
            style={{ 
              width: '100%', 
              minHeight: '160px',
              resize: 'vertical',
              fontSize: '1rem'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => navigate("/")} className="btn-secondary">
            {t.cancel}
          </button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? t.creating : t.generate}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreatePitch;
