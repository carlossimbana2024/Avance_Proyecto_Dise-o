function SobreNosotros() {
  return (
    <section className="about-container">
      <h2 className="about-title">Sobre Nosotros</h2>

      <div className="about-content">
        <div className="about-text">
          <p>
            En <strong>Polygym</strong> estamos comprometidos con tu bienestar y desarrollo físico. Desde nuestra fundación en 2020, ofrecemos entrenamientos personalizados, tecnología de punta y un ambiente motivador para ayudarte a alcanzar tus objetivos.
          </p>
          <p><strong>Misión:</strong> Ayudar a cada persona a alcanzar sus metas fitness.</p>
          <p><strong>Visión:</strong> Ser el gimnasio líder en la región para 2030.</p>
        </div>

        <div className="about-images">
          {/* Imagen 1 - gimnasio */}
          <figure>
            <img src="https://st3.depositphotos.com/1765561/14853/i/450/depositphotos_148533399-stock-photo-modern-gym-with-dumbbell-set.jpg" alt="Instalaciones del gimnasio" className="about-img" />
            <figcaption>Nuestras modernas instalaciones</figcaption>
          </figure>

          {/* Imagen 2 - entrenador */}
          <figure>
            <img src="https://gymnation.com/media/i4qnhudc/the-top-10-largest-gyms-worldwide.jpg?width=956&height=675&v=1da4f86dd3c9d00" alt="Entrenador personalizado" className="about-img" />
            <figcaption>Entrenadores certificados</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default SobreNosotros;
