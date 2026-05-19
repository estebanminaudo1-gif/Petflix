import React, { useState, useEffect } from 'react';

function App() {
  const [mpLinks, setMpLinks] = useState({
    cachorro: "#",
    adulto: "#",
    premium: "#"
  });
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    fetch('/api/plans')
      .then(res => res.json())
      .then(data => {
        setMpLinks({
          cachorro: data.cachorro || "#",
          adulto: data.adulto || "#",
          premium: data.premium || "#"
        });
      })
      .catch(err => console.error("Error fetching plans:", err));
  }, []);

  const handleSubscribeClick = (e, link, planName) => {
    if (link === "#") {
      e.preventDefault();
      setSelectedPlan(planName);
    }
  };

  if (selectedPlan) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '100vh', backgroundColor: '#fff5f2' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}>
          <img src="https://perrito-feliz-caja.lovable.app/assets/petflix-logo-C6ZaoWld.png" alt="Petflix Logo" style={{ height: '60px', marginBottom: '20px' }} />
          <h1 style={{ color: '#f76c31', marginBottom: '20px' }}>Checkout de Prueba</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
            Has seleccionado el <strong>{selectedPlan}</strong>.
          </p>
          <p style={{ color: '#666', marginBottom: '40px' }}>
            (Como aún no has configurado tu Access Token de Mercado Pago, te mostramos esta pantalla de prueba. Cuando lo configures, este botón te llevará directamente a la pasarela de pago real).
          </p>
          <button 
            className="btn btn-primary" 
            onClick={() => setSelectedPlan(null)}
            style={{ width: '100%' }}
          >
            Volver a la tienda
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="logo-container">
            <img 
              src="https://perrito-feliz-caja.lovable.app/assets/petflix-logo-C6ZaoWld.png" 
              alt="Petflix Logo" 
              className="logo-image" 
            />
          </div>
          <div className="nav-links">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#planes">Planes</a>
            <a href="#faq">FAQ</a>
            <a href="#planes" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '1rem' }}>Suscribirme</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Caja mensual de snacks y juguetes para tu perro</h1>
            <p>Snacks saludables, juguetes y sorpresas elegidas por expertos. Vos te relajás, tu perro mueve la cola. Simple, divertido y pensado para él.</p>
            <a href="#planes" className="btn btn-primary">Quiero mi caja mensual</a>
          </div>
          <div className="hero-image">
             <img src="https://perrito-feliz-caja.lovable.app/assets/hero-dog-box-RnrcuMER.jpg" alt="Perro feliz con su caja" />
          </div>
        </div>
      </header>

      <section id="como-funciona" className="section">
        <div className="container">
          <h2 className="section-title">Sin vueltas. Todo curado y a tu puerta.</h2>
          <div className="how-it-works-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Elegís el plan</h3>
              <p>Cachorro, Adulto o Premium. El que mejor se adapte a tu perro.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Nos contás de él</h3>
              <p>Tamaño, edad, alergias y juguete favorito. Una mini ficha y listo.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Armamos su caja</h3>
              <p>Curaduría mensual con snacks, juguetes y sorpresas seguras.</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>La recibís en casa</h3>
              <p>Llega cada mes a tu puerta. Vos solo abrís y disfrutás.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container features-container">
          <div className="features-image">
            <img src="https://perrito-feliz-caja.lovable.app/assets/box-contents-BDrjQgL5.jpg" alt="Contenido de la caja" />
          </div>
          <div className="features-content">
            <h2 style={{fontSize: '2.5rem', marginBottom: '20px'}}>Calidad, seguridad y diversión. En cada producto.</h2>
            <ul style={{listStyle: 'none', padding: 0}}>
              <li style={{marginBottom: '15px'}}><strong>Snacks saludables:</strong> Premios sin conservantes, ricos y aprobados por veterinarios.</li>
              <li style={{marginBottom: '15px'}}><strong>Juguetes seleccionados:</strong> Resistentes y adecuados al tamaño y energía de tu perro.</li>
              <li style={{marginBottom: '15px'}}><strong>Sorpresas mensuales:</strong> Productos nuevos para descubrir. La caja nunca se repite.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section trust-section" style={{ backgroundColor: '#fff5f2' }}>
        <div className="container trust-container" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <div className="trust-content" style={{ flex: 1 }}>
            <h2 style={{fontSize: '2.5rem', marginBottom: '20px'}}>Curamos cada caja como si fuera para nuestro propio perro</h2>
            <p>Amor real por los perros en cada detalle. Atención personalizada por WhatsApp y marcas 100% confiables.</p>
          </div>
          <div className="trust-image" style={{ flex: 1 }}>
            <img src="https://perrito-feliz-caja.lovable.app/assets/owner-dog-BhDz-tYI.jpg" alt="Dueño abrazando a su perro" style={{ width: '100%', borderRadius: '24px' }} />
          </div>
        </div>
      </section>

      <section id="planes" className="section plans">
        <div className="container">
          <h2 className="section-title">Elegí el plan para tu perro</h2>
          <div className="plans-grid">
            
            <div className="plan-card">
              <h3 className="plan-title">Plan Cachorro</h3>
              <p className="plan-subtitle">Para perros de 2 a 12 meses.</p>
              <ul className="plan-features">
                <li>Snacks blandos sin conservantes</li>
                <li>Juguete educativo</li>
                <li>Mordillo para dentición</li>
                <li>Mini guía de cachorros</li>
              </ul>
              <a href={mpLinks.cachorro} onClick={(e) => handleSubscribeClick(e, mpLinks.cachorro, "Plan Cachorro")} target="_blank" rel="noreferrer" className="btn btn-primary plan-btn">Suscribirme</a>
            </div>

            <div className="plan-card premium">
              <div className="plan-badge">El más elegido</div>
              <h3 className="plan-title">Plan Perro Feliz</h3>
              <p className="plan-subtitle">Para todo perro consentido.</p>
              <ul className="plan-features">
                <li>Snacks gourmet + funcionales</li>
                <li>2 juguetes premium</li>
                <li>Accesorio o higiene</li>
                <li>Regalo extra sorpresa</li>
              </ul>
              <a href={mpLinks.premium} onClick={(e) => handleSubscribeClick(e, mpLinks.premium, "Plan Perro Feliz (Premium)")} target="_blank" rel="noreferrer" className="btn btn-primary plan-btn">Suscribirme</a>
            </div>

            <div className="plan-card">
              <h3 className="plan-title">Plan Adulto</h3>
              <p className="plan-subtitle">Para perros de 1 a 7 años.</p>
              <ul className="plan-features">
                <li>Snacks naturales premium</li>
                <li>Juguete resistente</li>
                <li>Sorpresa mensual</li>
                <li>Tip del mes del experto</li>
              </ul>
              <a href={mpLinks.adulto} onClick={(e) => handleSubscribeClick(e, mpLinks.adulto, "Plan Adulto")} target="_blank" rel="noreferrer" className="btn btn-primary plan-btn">Suscribirme</a>
            </div>

          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <h2 className="section-title">Momentos felices de la comunidad Petflix</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <img src="https://perrito-feliz-caja.lovable.app/assets/hero-dog-box-RnrcuMER.jpg" alt="Gallery 1" style={{ width: '100%', borderRadius: '12px', height: '200px', objectFit: 'cover' }} />
            <img src="https://perrito-feliz-caja.lovable.app/assets/box-contents-BDrjQgL5.jpg" alt="Gallery 2" style={{ width: '100%', borderRadius: '12px', height: '200px', objectFit: 'cover' }} />
            <img src="https://perrito-feliz-caja.lovable.app/assets/dog-treat-ZAXanKTs.jpg" alt="Gallery 3" style={{ width: '100%', borderRadius: '12px', height: '200px', objectFit: 'cover' }} />
            <img src="https://perrito-feliz-caja.lovable.app/assets/owner-dog-BhDz-tYI.jpg" alt="Gallery 4" style={{ width: '100%', borderRadius: '12px', height: '200px', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <footer id="faq" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <img src="https://perrito-feliz-caja.lovable.app/assets/petflix-logo-C6ZaoWld.png" alt="Petflix Logo" style={{ height: '50px', marginBottom: '20px' }} />
              <p>Cajas mensuales con snacks, juguetes y sorpresas pensadas para hacer feliz a tu perro. Hechas con amor en Buenos Aires.</p>
            </div>
            <div className="footer-col">
              <h4>Explorar</h4>
              <ul>
                <li><a href="#como-funciona">Cómo funciona</a></li>
                <li><a href="#planes">Planes</a></li>
                <li><a href="#">Preguntas frecuentes</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Comunidad</h4>
              <ul>
                <li><a href="#">Consejos para tu perro</a></li>
                <li><a href="#">Adopción consciente</a></li>
                <li><a href="#">Entrenamiento</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contacto</h4>
              <ul>
                <li><a href="https://instagram.com/petflix_arg" target="_blank" rel="noreferrer">@petflix_arg</a></li>
                <li><a href="mailto:hola@petflix.com.ar">hola@petflix.com.ar</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Petflix. Hecho con amor para perros felices.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
