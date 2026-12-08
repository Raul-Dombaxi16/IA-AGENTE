import obterRespostasChat from '../service/openai.service.js'

export async function resultado(req, res) {
  try {
    const pergunta = req.body?.pergunta?.trim()
    if (!pergunta) return res.status(400).json({ erro: 'Escreve uma pergunta antes de enviar.' })
    const resposta = await obterRespostasChat(pergunta)
    return res.json({ resposta })
  } catch (erro) {
    console.error('Falha ao processar pergunta:', erro.message)
    return res.status(500).json({ erro: 'Não foi possível obter uma resposta neste momento.' })
  }
}
