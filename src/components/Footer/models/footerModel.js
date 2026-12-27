const footerModel = {
  footerInfo: {
    year: new Date().getFullYear(),
    author: "Manas Agnihotri",
    copyright: "All rights reserved.",
    email: "maa2416@columbia.edu",
    githubUrl: "https://github.com/manasagnihotri",
    linkedinUrl: "https://www.linkedin.com/in/manas-agnihotri",
    resumeUrl: "/Manas_Agnihotri_Resume.pdf",
  },

  getFooterInfo() {
    return this.footerInfo;
  },

  getCopyright() {
    return `© ${this.footerInfo.year} ${this.footerInfo.author}. ${this.footerInfo.copyright}`;
  },
};

export default footerModel;
