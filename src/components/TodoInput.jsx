import { useState } from 'react'

function TodoInput({ onAggiungi }) {
  const [testo, setTesto] = useState("")

  function gestisciSubmit(evento) {
    evento.preventDefault()
    if (testo.trim() === "") return
    onAggiungi(testo.trim())
    setTesto("")
  }

  return (
    <form onSubmit={gestisciSubmit}>
      <input
        type="text"
        value={testo}
        onChange={e => setTesto(e.target.value)}
        placeholder="Scrivi qui un task..."
      />
      <button type="submit">Aggiungi</button>
    </form>
  )
}

export default TodoInput
