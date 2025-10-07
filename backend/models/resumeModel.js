// import mongoose from "mongoose";

// const resumeSchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // link to the user
//     title: { type: String, required: true },
//     thumbnailLink: { type: String,   },
    
//     // Education as an array of objects
//     education: [ userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },

//     // ---------------- PROFILE ----------------
//     profile: {
//       firstName: { type: String },
//       lastName: { type: String },
//       title: { type: String }, // e.g., "Software Engineer"
//       summary: { type: String }, // short summary or objective
//       profileImage: { type: String }, // URL of profile image
//     },
//       {
//         institution: { type: String },
//         degree: { type: String },
//         fieldOfStudy: { type: String },
//         startYear: { type: Number },
//         endYear: { type: Number },
//       },
//     ],

//     // Experience as an array of objects
//     experience: [
//       {
//         company: { type: String },
//         role: { type: String },
//         startDate: { type: Date },
//         endDate: { type: Date },
//         description: { type: String },
//       },
//     ],

//     // Skills as an array of strings
//     skills: [{ type: String }],

//     // Optional: summary or objective
//     summary: { type: String },

//     // Optional: resume file URL
//     resumeFile: { type: String },
//   },
//   { timestamps: true } // automatically adds createdAt and updatedAt
// );

// const resumeModel = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

// export default resumeModel;


import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
        title: { type: String, required: true },
        thumbnailLink: { type: String,   },
        tamplate :{
            theme: String,
            colorPalette: [String]
        },

    // ---------------- PROFILE ----------------
    profileInfo: {
        profilePreviewUrl: String,
      fullName: { type: String },
      designation:String,
      summary: { type: String }, // short summary or objective
       
    },

    // ---------------- CONTACT INFORMATION ----------------
    contactInfo: {
      email: { type: String },
      phone: { type: String },
      location: { type: String },
      linkedin: { type: String },
      github: { type: String },
      website: { type: String },
    },

    // ---------------- WORK EXPERIENCE ----------------
    workExperience: [
      {
        company: { type: String },
        role: { type: String },
        startDate: { type: Date },
        endDate: { type: Date },
        description: { type: String },
      },
    ],

    // ---------------- EDUCATION ----------------
    education: [
      {
        degree: { type: String },
        institution: { type: String },
        fieldOfStudy: { type: String },
        startDate: { type: Number },
        endDate: { type: Number },
      },
    ],

    // ---------------- SKILLS ----------------
    skills: [{ name: String ,
        progres:Number
    }],

    // ---------------- PROJECTS ----------------
    projects: [
      {
        title: String,
        description: String,
        github: String,
        liveDemo: String,
      },
    ],

    // ---------------- CERTIFICATES ----------------
    certificates: [
      {
         title: String,
        isuser:String,
        year:String,
      },
    ],

    // ---------------- LANGUAGES ----------------
    languages: [{name: String,
        progres:Number, }],

    // ---------------- INTERESTS ----------------
    interests: [  String,
         
      ],
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

const resumeModel = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

export default resumeModel;
