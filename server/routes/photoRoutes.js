import express from "express";
import Photo from "../models/Photo.js";

const router = express.Router();


router.post("/", async (req, res) => {
    try {
        const { image } = req.body;
        const newPhoto = new Photo({ image });
        await newPhoto.save();
        res.status(201).json(newPhoto);
    } catch (error) {
        res.status(500).json({ message: "Error uploading photo", error });
    }
});


router.get("/", async (req, res) => {
    try {
        const photos = await Photo.find().sort({ createdAt: -1 });
        res.json(photos);
    } catch (error) {
        res.status(500).json({ message: "Error fetching photos", error });
    }
});

// Delete photo by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedPhoto = await Photo.findByIdAndDelete(req.params.id);
    if (!deletedPhoto) return res.status(404).json({ message: "Photo not found" });
    res.json({ message: "Photo deleted successfully", deletedPhoto });
  } catch (error) {
    res.status(500).json({ message: "Error deleting photo", error });
  }
});



export default router;
