import express from 'express';
import respostasRotas from './src/router/router.route.js'

const app = express();
const Porta = 3002;

app.use(express.json());
app.use('/api/resposta', respostasRotas);

app.listen(Porta, () => {
    console.log(`Servidor rodando na porta ${Porta}`);
});