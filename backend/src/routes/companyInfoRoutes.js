import express from 'express';
import { getCompanyInfo } from '../controllers/companyInfoController.js';

const router = express.Router();

router.get('/info', getCompanyInfo);

export default router;
