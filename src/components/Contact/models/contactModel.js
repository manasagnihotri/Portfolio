const contactModel = {
  contactInfo: {
    heading: "Let's talk",
    message:
      "I am looking for full-time AI Engineer, machine learning, and data roles. Email is the fastest way to reach me.",
    channels: [
      {
        name: "Email",
        value: "maa2416@columbia.edu",
        url: "mailto:maa2416@columbia.edu",
        type: "email",
      },
      {
        name: "LinkedIn",
        value: "linkedin.com/in/manas-agnihotri",
        url: "https://www.linkedin.com/in/manas-agnihotri",
        type: "social",
      },
      {
        name: "GitHub",
        value: "github.com/manasagnihotri",
        url: "https://github.com/manasagnihotri",
        type: "social",
      },
    ],
  },

  getContactInfo() {
    return this.contactInfo;
  },

  getContactChannels() {
    return this.contactInfo.channels;
  },
};

export default contactModel;
