import express from 'express';
import { getAllInquiries } from '../controllers/adminContactController.js';

const router = express.Router();

router.get('/', getAllInquiries);

export default router;
