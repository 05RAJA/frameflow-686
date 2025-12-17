import express from 'express';
import { getFeaturedProjects } from '../controllers/projectController.js';

const router = express.Router();

router.get('/featured', getFeaturedProjects);

export default router;
