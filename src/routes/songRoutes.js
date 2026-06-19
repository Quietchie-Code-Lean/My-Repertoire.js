import { Router } from 'express';
import { deleteSong, getSongs, postSongs, updateSong } from '../controllers/songController.js';

const router = Router();



//GET
router.get("/", getSongs);


//POST
router.post("/", postSongs);


//PUT
router.put("/:id", updateSong);


//DELETE
router.delete("/:id", deleteSong);



export default router;