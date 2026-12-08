
function Mensagem({ mensagem }) {
  const isBot = mensagem.remetente === 'bot'

  return (
    <div className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
        isBot
          ? 'rounded-bl-md bg-white text-slate-800'
          : 'rounded-br-md bg-purple-600 text-white'
      }`}>
        <p className="mb-1 text-xs font-semibold opacity-70">
          {isBot ? 'Rarvis' : 'Tu'}
        </p>

        <p className="whitespace-pre-wrap" style={{ overflowWrap: 'break-word' }}>
          {mensagem.text}
        </p>
      </div>
    </div>
  )
}

export default Mensagem
