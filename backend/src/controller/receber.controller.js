import obterRespostasChat from '../service/openai.service.js';

export const resultado = async function(req, res){
    try{
        const { pergunta } = req.body;

        if(!pergunta){
            return res.status(400).json({
                erro: "Deixou vazio"
            });
        }

        const resposta = await obterRespostasChat(pergunta);

        res.json(resposta);
    } catch{
        res.status(500).json({
            message: "erro ao processar pergunta"
        });
    }
}