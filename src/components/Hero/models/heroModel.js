const heroModel = {
  name: "Manas Agnihotri",
  title: "AI Engineer",
  affiliation: "MS Data Science, Columbia University",
  availability: "Open to full-time AI Engineer, ML, and data roles",
  bio: "I build retrieval and language systems that answer questions with evidence. Recent work includes hybrid RAG and Text-to-SQL over legal contracts at L'Oréal, NLP over biomedical literature at Columbia's Arinzeh Lab, and data systems for public-sector operations.",
  location: "New York, NY",
  email: "maa2416@columbia.edu",
  resumeUrl: "/Manas_Agnihotri_Resume.pdf",
  resumeLabel: "Download Resume",
  githubUrl: "https://github.com/manasagnihotri",
  linkedinUrl: "https://www.linkedin.com/in/manas-agnihotri",
  highlights: [
    { label: "Most recent", value: "AI Engineer, L'Oréal" },
    { label: "Graduate study", value: "Columbia, Aug 2025 – Dec 2026" },
    { label: "Focus", value: "RAG, Text-to-SQL, NLP, data engineering" },
  ],

  getHeroData() {
    return {
      name: this.name,
      title: this.title,
      affiliation: this.affiliation,
      availability: this.availability,
      bio: this.bio,
      location: this.location,
      email: this.email,
      resumeUrl: this.resumeUrl,
      resumeLabel: this.resumeLabel,
      githubUrl: this.githubUrl,
      linkedinUrl: this.linkedinUrl,
      highlights: this.highlights,
    };
  },
};

export default heroModel;
