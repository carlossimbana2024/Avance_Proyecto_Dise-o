import { useState, useEffect } from 'react';
import Footer from './Footer'; // Ajusta la ruta según tu estructura

function Contacto() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { hour: '2-digit', minute: '2-digit', hour12: true, timeZoneName: 'short', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      const parts = formatter.formatToParts(now);
      let formatted = '';
      parts.forEach(part => {
        if (part.type === 'hour') formatted += part.value.padStart(2, '0');
        else if (part.type === 'minute') formatted += `:${part.value.padStart(2, '0')}`;
        else if (part.type === 'dayPeriod') formatted += ` ${part.value.toUpperCase()}`;
        else if (part.type === 'timeZoneName') formatted += ` -${part.value.split('/')[1]}`;
        else if (part.type === 'weekday') formatted += ` on ${part.value}`;
        else if (part.type === 'month') formatted += ` ${part.value}`;
        else if (part.type === 'day') formatted += ` ${part.value}`;
        else if (part.type === 'year') formatted += `, ${part.value}`;
      });
      setCurrentDateTime(formatted);
    };

    updateDateTime(); // Establece la fecha y hora inicial
    const interval = setInterval(updateDateTime, 60000); // Actualiza cada minuto
    return () => clearInterval(interval); // Limpia el intervalo al desmontar
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar lógica para enviar el formulario (por ejemplo, a un API)
    console.log('Formulario enviado:', { name, email, subject, message });
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="home-container">
      <h1 className="welcome-text">Contacto</h1>

      <div className="contact-form-container">
        <h2 className="section-title">Formulario de Contacto</h2>
        {submitted && <p className="auth-success">¡Mensaje enviado con éxito! Gracias por contactarnos.</p>}
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="auth-input"
            required
          />
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="auth-input"
            required
          />
          <input
            type="text"
            placeholder="Asunto"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="auth-input"
            required
          />
          <textarea
            placeholder="Mensaje"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="auth-input"
            rows="5"
            required
          />
          <button type="submit" className="auth-button">Enviar</button>
        </form>
        <p className="contact-date">Fecha y Hora Actual: {currentDateTime}</p>
      </div>

      <Footer />
    </div>
  );
}

export default Contacto;