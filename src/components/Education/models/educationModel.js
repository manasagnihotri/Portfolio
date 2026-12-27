const educationModel = {
  educationList: [
    {
      degree: "Master of Science in Data Science",
      institution: "Columbia University",
      location: "New York City, NY",
      period: "Aug 2025 – Dec 2026",
      description:
        "Coursework: Statistics, Exploratory Data Analysis, Applied Machine Learning, Algorithms for Data Science.",
    },
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "SRM Institute of Science and Technology",
      location: "Chennai, India",
      period: "Jun 2021 – May 2025",
      description:
        "Coursework: Database Management, Data Structures, Artificial Intelligence, Machine Learning.",
    },
  ],

  getEducation() {
    return this.educationList;
  },
};

export default educationModel;
