// ULTRA-FAST LOCAL PITCH GENERATION
// No API calls, instant results

// Helper to generate a startup name from description
const generateStartupName = (description) => {
  const words = description.trim().toLowerCase().split(/\s+/).filter(Boolean);
  
  if (words.length === 0) return 'InnovateHub';
  
  // Take first 2-3 meaningful words and capitalize
  const meaningfulWords = words
    .filter(w => w.length > 3) // Skip short words
    .slice(0, 3);
  
  if (meaningfulWords.length === 0) {
    // Use first 2 words if all are short
    return words.slice(0, 2)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join('');
  }
  
  return meaningfulWords
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
};

// INSTANT pitch generator - no delays, pure JavaScript
const generateInstantPitch = (ideaData) => {
  const { description, industry, tone } = ideaData;
  
  const startupName = generateStartupName(description);
  const industryLower = (industry || 'business').toLowerCase();
  
  // Tone-based content templates
  const toneContent = {
    professional: {
      tagline: "Innovation Meets Excellence",
      elevatorPitch: `${startupName} delivers cutting-edge solutions for the ${industryLower} industry. We combine advanced technology with proven methodologies to drive exceptional results and measurable growth for our clients. Our platform streamlines operations and maximizes efficiency.`,
      problemStatement: `The ${industryLower} industry struggles with outdated processes, inefficient workflows, and lack of innovation. Current solutions fail to meet modern business demands and customer expectations, resulting in lost productivity and revenue.`,
      solutionStatement: `${startupName} provides a comprehensive platform that leverages cutting-edge technology to streamline operations, improve efficiency, and deliver measurable ROI. Our solution addresses core industry challenges with proven results and exceptional user experience.`,
      targetAudience: `Our primary target audience includes ${industryLower} professionals, business owners, C-level executives, and decision-makers seeking innovative solutions to optimize their operations and drive sustainable growth.`,
      uniqueValueProposition: `What sets ${startupName} apart is our unique combination of advanced technology, industry expertise, and proven results. We deliver solutions that are both powerful and user-friendly, ensuring rapid adoption and maximum impact.`
    },
    casual: {
      tagline: "Making Things Better, Simply",
      elevatorPitch: `${startupName} is all about making ${industryLower} easier and more enjoyable for everyone. We've built something that actually works and people genuinely love to use. No complicated features, just real solutions.`,
      problemStatement: `Let's be honest - most ${industryLower} tools are way too complicated and boring. People struggle with confusing interfaces and outdated systems that make their jobs harder instead of easier. It's frustrating.`,
      solutionStatement: `${startupName} changes the game with a simple, intuitive platform that makes ${industryLower} work actually enjoyable. We focus on what matters: user experience, simplicity, and real-world results that make a difference.`,
      targetAudience: `We're building for ${industryLower} professionals who want tools that actually work and don't require a PhD to use. Our users value simplicity, efficiency, and getting things done without the headache.`,
      uniqueValueProposition: `${startupName} stands out because we actually listen to our users and build features they want. We're not just another tech company - we're your partners in making work easier and better.`
    },
    innovative: {
      tagline: "Tomorrow's Solutions, Today",
      elevatorPitch: `${startupName} is pioneering the future of ${industryLower} with breakthrough technology that fundamentally transforms how businesses operate. We're not just following trends - we're creating them and setting new industry standards.`,
      problemStatement: `The ${industryLower} industry is at a critical crossroads. Traditional approaches are failing to keep pace with rapid technological change, evolving customer expectations, and emerging market dynamics.`,
      solutionStatement: `${startupName} leverages emerging technologies like AI, machine learning, and advanced analytics to create next-generation solutions that anticipate future needs and deliver unprecedented value to our clients.`,
      targetAudience: `We serve forward-thinking ${industryLower} leaders, early adopters, and innovation-driven organizations that want to stay ahead of the curve, disrupt their markets, and lead the future of their industry.`,
      uniqueValueProposition: `${startupName} is the only platform that combines cutting-edge technology with deep industry insights to deliver solutions that don't just meet today's needs - they anticipate and solve tomorrow's challenges.`
    },
    playful: {
      tagline: "Where Ideas Come to Life! 🎨",
      elevatorPitch: `${startupName} brings creativity and fun to the ${industryLower} world! We believe work should be enjoyable, and our platform makes that possible with engaging tools, delightful experiences, and a splash of personality.`,
      problemStatement: `The ${industryLower} industry has become too serious and rigid. People are losing their creativity and passion because tools are boring, uninspiring, and feel like... well, work. Where's the joy?`,
      solutionStatement: `${startupName} injects creativity, joy, and a little magic into ${industryLower} work. Our platform combines powerful functionality with engaging design to make every task enjoyable, productive, and dare we say... fun!`,
      targetAudience: `We're for creative ${industryLower} professionals, teams, and organizations that value innovation, collaboration, and making work fun. Our users are passionate about what they do and want tools that match their energy.`,
      uniqueValueProposition: `${startupName} is unique because we make ${industryLower} work fun and engaging without sacrificing power or professionalism. We combine serious functionality with playful design to create tools people actually want to use every day.`
    }
  };

  const content = toneContent[tone] || toneContent.professional;
  
  // Color palettes for different vibes
  const colorPalettes = [
    { primary: "#3B82F6", secondary: "#1E40AF", accent: "#F59E0B", name: "Ocean Blue" },
    { primary: "#10B981", secondary: "#047857", accent: "#F59E0B", name: "Fresh Green" },
    { primary: "#8B5CF6", secondary: "#7C3AED", accent: "#F59E0B", name: "Royal Purple" },
    { primary: "#EF4444", secondary: "#DC2626", accent: "#F59E0B", name: "Bold Red" },
    { primary: "#F59E0B", secondary: "#D97706", accent: "#3B82F6", name: "Sunny Orange" },
    { primary: "#EC4899", secondary: "#DB2777", accent: "#F59E0B", name: "Vibrant Pink" }
  ];
  
  const randomPalette = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
  
  return {
    startupName,
    tagline: content.tagline,
    elevatorPitch: content.elevatorPitch,
    problemStatement: content.problemStatement,
    solutionStatement: content.solutionStatement,
    targetAudience: content.targetAudience,
    uniqueValueProposition: content.uniqueValueProposition,
    landingPageCopy: {
      heroTitle: `Transform Your ${industry} Business`,
      heroSubtitle: `Discover how ${startupName} can revolutionize your operations and drive unprecedented growth in the ${industryLower} industry.`,
      features: [
        "Advanced Technology Integration",
        "User-Friendly Interface", 
        "Proven Results & ROI",
        "24/7 Customer Support"
      ],
      callToAction: "Get Started Today"
    },
    colorPalette: randomPalette,
    logoConcept: `A modern, minimalist logo featuring geometric shapes that represent innovation and connectivity. The design uses ${randomPalette.name} color palette to convey professionalism, trust, and forward-thinking vision.`,
    industry: industry,
    tone: tone,
    description: description
  };
};

// INSTANT pitch generation - returns immediately
export const generateStartupPitch = async (ideaData) => {
  console.log('⚡ INSTANT pitch generation starting...');
  
  try {
    // Generate pitch instantly - synchronous operation wrapped in Promise
    const pitch = generateInstantPitch(ideaData);
    console.log('✅ INSTANT pitch generated in <1ms!');
    return pitch;
  } catch (error) {
    console.error('❌ Error in instant generation:', error);
    
    // Ultra-reliable fallback
    return {
      startupName: "InnovateHub",
      tagline: "Innovation Meets Excellence",
      elevatorPitch: "A revolutionary platform that transforms how businesses operate in the modern era.",
      problemStatement: "Current solutions fail to meet modern business demands and expectations.",
      solutionStatement: "We provide cutting-edge technology to solve core challenges efficiently.",
      targetAudience: "Business professionals and organizations seeking innovative solutions.",
      uniqueValueProposition: "Our unique combination of technology and user experience sets us apart.",
      landingPageCopy: {
        heroTitle: "Transform Your Business",
        heroSubtitle: "Discover how we can revolutionize your operations.",
        features: ["Advanced Technology", "User-Friendly Design", "Proven Results", "24/7 Support"],
        callToAction: "Get Started Today"
      },
      colorPalette: { primary: "#3B82F6", secondary: "#1E40AF", accent: "#F59E0B", name: "Ocean Blue" },
      logoConcept: "A modern, minimalist logo featuring geometric shapes representing innovation.",
      industry: ideaData.industry || "Technology",
      tone: ideaData.tone || "professional",
      description: ideaData.description || "Business solution"
    };
  }
};

// INSTANT regeneration for specific sections
export const regeneratePitchSection = async (ideaData, section) => {
  console.log(`⚡ INSTANT regeneration of ${section}...`);
  
  try {
    // Generate new content instantly
    const pitch = generateInstantPitch(ideaData);
    return pitch[section] || `Updated ${section} content`;
  } catch (error) {
    console.error(`❌ Error regenerating ${section}:`, error);
    return `Updated ${section} content`;
  }
};
