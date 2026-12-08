import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api/'

export async function api(pergunta) {
  const response = await axios.post(`${API_URL}resposta/perguntar`, { pergunta })
  return response.data.resposta
}
