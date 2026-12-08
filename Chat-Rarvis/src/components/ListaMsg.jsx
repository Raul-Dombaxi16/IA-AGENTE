import Mensagem from './mensagem.jsx'

function ListaMensagens({ mensagens }) {
  return (
    <div className="flex flex-col gap-4">
      {mensagens.map((mensagem) => (
        <Mensagem key={mensagem.id} mensagem={mensagem} />
      ))}
    </div>
  )
}

export default ListaMensagens
