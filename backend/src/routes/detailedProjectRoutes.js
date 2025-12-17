import express from 'express';
import { getProjectById } from '../controllers/detailedProjectController.js';

const router = express.Router();

router.get('/:id', getProjectById);

export default router;
