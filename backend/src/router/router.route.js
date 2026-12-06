import express from 'express';
import { resultado } from '../controller/receber.controller.js';

const router = express.Router();

router.post('/perguntar', resultado);

export default router;