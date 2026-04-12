import { 
  collection, 
  addDoc, 
  getDocs,
  getDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase/firebase';

const PITCHES_COLLECTION = 'pitches';

// ULTRA-FAST save with minimal data and better error handling
export const savePitch = async (userId, pitchData) => {
  try {
    console.log('💾 ULTRA-FAST saving pitch to Firestore...');
    
    // Validate required data
    if (!userId) {
      throw new Error('User ID is required');
    }
    
    if (!pitchData) {
      throw new Error('Pitch data is required');
    }
    
    // Create minimal pitch object for ULTRA-FAST save
    const pitchToSave = {
      userId,
      startupName: pitchData.startupName || 'Untitled Pitch',
      tagline: pitchData.tagline || 'Great idea',
      elevatorPitch: pitchData.elevatorPitch || '',
      problemStatement: pitchData.problemStatement || '',
      solutionStatement: pitchData.solutionStatement || '',
      targetAudience: pitchData.targetAudience || '',
      uniqueValueProposition: pitchData.uniqueValueProposition || '',
      landingPageCopy: pitchData.landingPageCopy || {
        heroTitle: 'Transform Your Business',
        heroSubtitle: 'Discover innovation',
        features: ['Feature 1', 'Feature 2', 'Feature 3'],
        callToAction: 'Get Started'
      },
      colorPalette: pitchData.colorPalette || { 
        primary: '#3B82F6', 
        secondary: '#1E40AF', 
        accent: '#F59E0B' 
      },
      logoConcept: pitchData.logoConcept || 'Modern logo design',
      industry: pitchData.industry || 'Technology',
      tone: pitchData.tone || 'professional',
      description: pitchData.description || '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    console.log('📝 Pitch data prepared:', pitchToSave.startupName);
    
    // ULTRA-FAST save with timeout
    const savePromise = addDoc(collection(db, PITCHES_COLLECTION), pitchToSave);
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Save timeout')), 1500)
    );
    
    const docRef = await Promise.race([savePromise, timeoutPromise]);
    console.log('✅ ULTRA-FAST pitch saved! ID:', docRef.id);
    return docRef.id;
    
  } catch (error) {
    console.error('❌ Error saving pitch:', error);
    throw new Error(`Failed to save pitch: ${error.message}`);
  }
};

// FAST fetch single pitch by ID with better debugging
export const getPitchById = async (pitchId) => {
  try {
    console.log('📥 Fetching pitch by ID:', pitchId);
    console.log('📥 Collection:', PITCHES_COLLECTION);
    
    if (!pitchId) {
      console.error('❌ No pitch ID provided');
      return null;
    }
    
    const pitchRef = doc(db, PITCHES_COLLECTION, pitchId);
    console.log('📥 Pitch reference:', pitchRef.path);
    
    const pitchSnap = await getDoc(pitchRef);
    console.log('📥 Document exists:', pitchSnap.exists());
    
    if (pitchSnap.exists()) {
      const pitch = {
        id: pitchSnap.id,
        ...pitchSnap.data()
      };
      console.log('✅ Pitch found:', pitch.startupName);
      console.log('✅ Pitch owner:', pitch.userId);
      return pitch;
    } else {
      console.log('❌ Pitch not found in database');
      return null;
    }
    
  } catch (error) {
    console.error('❌ Error fetching pitch:', error);
    console.error('❌ Error details:', error.message);
    return null;
  }
};

// FAST fetch all user pitches
export const getUserPitches = async (userId) => {
  try {
    console.log('📥 Fetching pitches for user:', userId);
    
    // Simple query for maximum speed
    const q = query(
      collection(db, PITCHES_COLLECTION),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    
    const pitches = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Sort by creation date (newest first)
    pitches.sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
      return dateB - dateA;
    });
    
    console.log('✅ Fetched pitches:', pitches.length);
    return pitches;
    
  } catch (error) {
    console.error('❌ Error fetching pitches:', error);
    return [];
  }
};

// FAST update
export const updatePitch = async (pitchId, updates) => {
  try {
    console.log('✏️ Updating pitch:', pitchId);
    
    const pitchRef = doc(db, PITCHES_COLLECTION, pitchId);
    await updateDoc(pitchRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
    
    console.log('✅ Pitch updated!');
    
  } catch (error) {
    console.error('❌ Error updating pitch:', error);
    throw new Error('Failed to update pitch');
  }
};

// FAST delete
export const deletePitch = async (pitchId) => {
  try {
    console.log('🗑️ Deleting pitch:', pitchId);
    
    const pitchRef = doc(db, PITCHES_COLLECTION, pitchId);
    await deleteDoc(pitchRef);
    
    console.log('✅ Pitch deleted!');
    
  } catch (error) {
    console.error('❌ Error deleting pitch:', error);
    throw new Error('Failed to delete pitch');
  }
};
