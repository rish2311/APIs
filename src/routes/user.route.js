// import express from 'express';
import { validateUser } from '../middlewares/validate';

const router = express.Router();    

router.post("/", validateUser ,createUser);
router.put("/:id", validateUser, updateUser);