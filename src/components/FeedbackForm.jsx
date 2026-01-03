import { useState } from 'react'
import '../../src/FeedbackForm.css'

const FeedbackForm = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [comment, setComment] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!name || !email || !comment) {
      alert('Preencha todos os campos')
      return
    }else{
        alert(
      `Nome: ${name}\nEmail: ${email}\nComentário: ${comment}`
    )
    }

    
    setName('')
    setEmail('')
    setComment('')
    
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2 style={{textTransform:'uppercase'}}>Seu Feedback</h2>

      <label>
        Nome
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label>
        Comentário
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </label>

      <button type="submit">
        Enviar
      </button>
    </form>
  )
}

export default FeedbackForm
