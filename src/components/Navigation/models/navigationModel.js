const navigationModel = {
  navItems: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],

  socialLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/manas-agnihotri" },
    { name: "GitHub", url: "https://github.com/manasagnihotri" },
  ],

  resumeUrl: "/Manas_Agnihotri_Resume.pdf",

  getNavItems() {
    return this.navItems;
  },

  getSocialLinks() {
    return this.socialLinks;
  },

  getResumeUrl() {
    return this.resumeUrl;
  },
};

export default navigationModel;
