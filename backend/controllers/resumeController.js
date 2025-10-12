// import Resume from "../models/resumeModel.js";
// import fs from 'fs'
// import path from 'path'

// export const createResume = async (req, res){
//     try{
//         const {title } = req.body;
//         // default tamplate
//           // Default template
//         const defaultResumeData = {
//             profileInfo: {
//                 profileImg: null,
//                 previewUrl: '',
//                 fullName: '',
//                 designation: '',
//                 summary: '',
//             },
//             contactInfo: {
//                 email: '',
//                 phone: '',
//                 location: '',
//                 linkedin: '',
//                 github: '',
//                 website: '',
//             },
//             workExperience: [
//                 {
//                     company: '',
//                     role: '',
//                     startDate: '',
//                     endDate: '',
//                     description: '',
//                 },
//             ],
//             education: [
//                 {
//                     degree: '',
//                     institution: '',
//                     startDate: '',
//                     endDate: '',
//                 },
//             ],
//             skills: [
//                 {
//                     name: '',
//                     progress: 0,
//                 },
//             ],
//             projects: [
//                 {
//                     title: '',
//                     description: '',
//                     github: '',
//                     liveDemo: '',
//                 },
//             ],
//             certifications: [
//                 {
//                     title: '',
//                     issuer: '',
//                     year: '',
//                 },
//             ],
//             languages: [
//                 {
//                     name: '',
//                     progress: '',
//                 },
//             ],
//             interests: [''],
//         };
//         const newResume = await Resume.create({
//             userId: req.user.id,
//             title,
//             ...defaultResumeData,
//             ...req.body,
//         })
//         res.status(201).json(newResume)
//     }
//     catch(error){
//         res.status.(500).json({message:"Failed to create resume" , error: error.message})

//     }
// }

// // get function 
 
// export const getUserResume = async (req, res)=>{
//     try{
//         const resume = (await Resume.find({userId: req.user._id})).sort({
//             updatedAt: -1
//         });
//         res.json(resume)
//     }
//     catch(error){
//         res.status.json({message:"failed to get resume", error: error.message})
//     }

// }

// // get resmume by id
// export const getResumeById = async (req, res)=>{
//     try{
//         const resume = await Resume.findOne({_id: req.params.id , userID: req.user._id})
//         if(!resume){
//             res.status(500).json({message:"resume not found"})
//         }
//         res.json(resume)
//     } catch(error){

//         res.status.json({message:"failed to get resume", error: error.message})
//     }
// }

// // update resume 

// export const updateResume = async (req, res)=>{
//     try{
//         const resume = await Resume.findOne({_id: req.params.id , userID: req.user._id})
//         if(!resume){
//             res.status(500).json({message:"resume not found or not authorized"})
//         }
        
//         // merge update resumes
//         Object.assign(resume, req.body)
//         //save update resume
//          const saveResume = await resume.save();
//          res.json(saveResume)
//     } catch(error){

//         res.status.json({message:"failed to update  resume", error: error.message})
//     }
// }

// // delete resume 

// export const deleteResume = async (req, res)=>{
//     try{
//         const resume = await Resume.findOne({profileInfo.profileProviderUrl})
//         if(!resume){
//             res.status(500).json({message:"resume not found"})
//         }
//         const uploadsFolder = path.join(process.cwd(), 'uploads')

//         //delete thumnail function 
//         if(resume.thumbnailLink){
//             const oldThumbnail = path.join(uploadsFolder, path.basename(resume.thumbnailLink))
//             if(fs.existsSync(oldThumbnail)){
//                 fs.unlinkSync(oldThumbnail)
//             }
//         }
//         if(resume.profileInfo.profileProviderUrl){
//             const oldThumbnail = path.join(uploadsFolder, path.basename(resume.profileInfo.profileProviderUrl))
            
//             if(fs.existsSync(oldThumbnail)){
//                 fs.unlinkSync(oldThumbnail);
//             }
//             //delete resume DOC 
//             const deleted = await Resume.findOneAndDelete({
//                 _id: req.params.id ,
//                  userID: req.user._id
//             })
//             if(!deleted){
//                 res.status(404).json({message:"resume not found or not authorized"})
//             }
//             res.json({message:"resume deleted successfull"})

//         }
        
//     } catch(error){

//         res.status.json({message:"failed to delete  resume", error: error.message})
//     }
// }

import Resume from "../models/resumeModel.js";
import fs from "fs";
import path from "path";

// ---------------- CREATE RESUME ----------------
export const createResume = async (req, res) => {
  try {
    const { title } = req.body;

    // Default empty structure for new resume
    const defaultResumeData = {
      profileInfo: {
        profilePreviewUrl: "",
        fullName: "",
        designation: "",
        summary: "",
      },
      contactInfo: {
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
        website: "",
      },
      workExperience: [
        { company: "", role: "", startDate: "", endDate: "", description: "" },
      ],
      education: [
        { degree: "", institution: "", fieldOfStudy: "", startDate: "", endDate: "" },
      ],
      skills: [{ name: "", progress: 0 }],
      projects: [{ title: "", description: "", github: "", liveDemo: "" }],
      certificates: [{ title: "", issuer: "", year: "" }],
      languages: [{ name: "", progress: 0 }],
      interests: [""],
    };

    const newResume = await Resume.create({
      userId: req.user._id,
      title,
      ...defaultResumeData,
      ...req.body,
    });

    res.status(201).json(newResume);
  } catch (error) {
    res.status(500).json({ message: "Failed to create resume", error: error.message });
  }
};

// ---------------- GET ALL USER RESUMES ----------------
export const getUserResume = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: "Failed to get resumes", error: error.message });
  }
};

// ---------------- GET RESUME BY ID ----------------
export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: "Failed to get resume", error: error.message });
  }
};

// ---------------- UPDATE RESUME ----------------
export const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: "Resume not found or not authorized" });
    }

    Object.assign(resume, req.body);
    const savedResume = await resume.save();
    res.json(savedResume);
  } catch (error) {
    res.status(500).json({ message: "Failed to update resume", error: error.message });
  }
};

// ---------------- DELETE RESUME ----------------
export const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    const uploadsFolder = path.join(process.cwd(), "uploads");

    // Delete thumbnail if exists
    if (resume.thumbnailLink) {
      const thumbnailPath = path.join(uploadsFolder, path.basename(resume.thumbnailLink));
      if (fs.existsSync(thumbnailPath)) fs.unlinkSync(thumbnailPath);
    }

    // Delete profile image if exists
    if (resume.profileInfo?.profilePreviewUrl) {
      const profilePath = path.join(uploadsFolder, path.basename(resume.profileInfo.profilePreviewUrl));
      if (fs.existsSync(profilePath)) fs.unlinkSync(profilePath);
    }

    await Resume.deleteOne({ _id: req.params.id, userId: req.user._id });
    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete resume", error: error.message });
  }
};
