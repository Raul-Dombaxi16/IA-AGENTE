import express from 'express'

import {resposta} from ':/controller/receber.controller.js'

const router=express.Router();

router.post('/perguntar',resposta);

export default router