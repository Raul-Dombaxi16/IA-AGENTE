import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import respostasRotas from './src/router/router.route.js'

dotenv.config()
const app = express()
const PORTA = process.env.PORT || 3002

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use('/api/resposta', respostasRotas)
app.get('/', (_req, res) => res.json({ mensagem: 'API Rarvis está online.' }))

app.listen(PORTA, () => console.log(`Servidor Rarvis a funcionar na porta ${PORTA}`))
