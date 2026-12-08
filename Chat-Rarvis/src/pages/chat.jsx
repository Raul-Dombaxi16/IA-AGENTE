
import { useState } from 'react'
import ListaMensagens from '../components/ListaMsg.jsx'
import { api } from '../services/apI.js'

function ChatConversas() {
  const [mensagens, setMensagens] = useState([
    {
      id: 1,
      text: 'Olá! Sou o Rarvis. Como posso ajudar?',
      remetente: 'bot',
    },
  ])

  const [texto, setTexto] = useState('')
  const [aEnviar, setAEnviar] = useState(false)

  async function enviarMensagem(event) {
    event.preventDefault()

    const pergunta = texto.trim()

    if (!pergunta || aEnviar) return

    setMensagens((anteriores) => [
      ...anteriores,
      {
        id: Date.now(),
        text: pergunta,
        remetente: 'user',
      },
    ])

    setTexto('')
    setAEnviar(true)

    try {
      const resposta = await api(pergunta)

      setMensagens((anteriores) => [
        ...anteriores,
        {
          id: Date.now() + 1,
          text: resposta || 'Não consegui obter uma resposta. Tenta novamente.',
          remetente: 'bot',
        },
      ])
    } catch {
      setMensagens((anteriores) => [
        ...anteriores,
        {
          id: Date.now() + 1,
          text: 'Não consegui ligar ao servidor. Confirma se o backend está ligado e se a chave da API está configurada.',
          remetente: 'bot',
        },
      ])
    } finally {
      setAEnviar(false)
    }
  }

  return (
    <main className="min-h-screen  px-4 py-8" style={{
  background: "linear-gradient(...)",
  backgroundColor: "#0f172a"
}}>
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col">

        <header className="mb-6 text-center">
           <h1 className="mb-2 text-3xl  font-bold text-white">
    Rarvis
  </h1>
          

          <p className="text-slate-600">
            O teu assistente para tirar dúvidas e criar novas ideias
          </p>
        </header>

        <section className="flex flex-1 flex-col rounded-3xl border border-white/70 bg-white/75 p-4 shadow-xl backdrop-blur sm:p-6">

          <div className="mb-4 flex-1 space-y-4">
            <ListaMensagens mensagens={mensagens} />

            {aEnviar && (
              <p className="text-sm text-slate-500">
                Rarvis está a responder...
              </p>
            )}
          </div>

          <form
            onSubmit={enviarMensagem}
            className="flex items-center gap-3 border-t border-slate-200 pt-4"
          >
            <input
              value={texto}
              onChange={(event) => setTexto(event.target.value)}
              placeholder="Escreve a tua mensagem..."
              aria-label="Escreve a tua mensagem"
              className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />

            <button
              type="submit"
              disabled={aEnviar || !texto.trim()}
              className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {aEnviar ? 'A enviar...' : 'Enviar'}
            </button>
          </form>

        </section>
      </div>
    </main>
  )
}

export default ChatConversas
