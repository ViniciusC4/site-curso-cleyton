import { useState, useEffect } from 'react'
import logo from './assets/logo.jpg'
import './App.css'

// Componente Button simples
const Button = ({ children, onClick, className = "", ...props }) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

// Ícones SVG simples
const WrenchIcon = () => (
  <svg className="icon-large orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const SearchIcon = () => (
  <svg className="icon-large cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
)

const DollarIcon = () => (
  <svg className="icon-large yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
  </svg>
)

const SmartphoneIcon = () => (
  <svg className="icon-large blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" />
  </svg>
)

const TargetIcon = () => (
  <svg className="icon-large green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
)

const CheckIcon = () => (
  <svg className="icon-large purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

const StarIcon = () => (
  <svg className="icon-small yellow-fill" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const UsersIcon = () => (
  <svg className="icon-xl white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
)

const AwardIcon = () => (
  <svg className="icon-xl yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
)

const CheckCircleIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  })

  // Contador regressivo
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleWhatsAppClick = () => {
    // Substitua pelo seu link real do WhatsApp
    window.open('https://chat.whatsapp.com/CroogB9ZEj6LMH75y2UBfl?mode=ems_wa_t', '_blank')
    alert('🎉 Parabéns! Em breve você será redirecionado para o WhatsApp.')
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="logo-container">
              <img src={logo} alt="Dr. Inverter" className="logo" />
            </div>

            <h1 className="hero-title">
              <span className="gradient-text"> Junte-se ao Grupo Exclusivo de Eletrônica Do Dr. Inverter</span>
            </h1>
            <h1 className="hero-subtitle">Aprenda, troque experiências e receba materiais diretamente de um especialista antes de qualquer lançamento oficial!</h1>

            <Button
              onClick={handleWhatsAppClick}
              className="btn-primary btn-pulse"
            >
              👉 Quero Entrar no Grupo Agora!
            </Button>
          </div>
        </div>
      </section>

      {/* Seção de Urgência */}
      <section className="urgency-section">
        <div className="container">
          <h2 className="section-title white">
            ⏰ Entre agora - vagas limitadas no grupo

          </h2>

          <div className="countdown">
            <div className="countdown-item">
              <div className="countdown-number">{timeLeft.days}</div>
              <div className="countdown-label">Dias</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">{timeLeft.hours}</div>
              <div className="countdown-label">Horas</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">{timeLeft.minutes}</div>
              <div className="countdown-label">Min</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">{timeLeft.seconds}</div>
              <div className="countdown-label">Seg</div>
            </div>
          </div>

          <p className="urgency-text">
            Quem entrar primeiro terá acesso prioritário às lives e materiais exclusivos antes de todo mundo.
          </p>
        </div>
      </section>

      {/* O Que Você Vai Aprender */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title white">
            Você Vai Encontrar No Grupo ↓
          </h2>

          <div className="benefits-grid">

            <div className="benefit-card">
              <TargetIcon />
              <h3>Oportunidade antecipada</h3>
              <p>Quem estiver no grupo será avisado primeiro quando o curso completo abrir, garantindo prioridade de inscrição e acesso a bônus exclusivos antes de qualquer lançamento oficial.</p>
            </div>

            <div className="benefit-card">
              <WrenchIcon />
              <h3>Acesso direto ao especialista</h3>
              <p>Tire dúvidas, peça orientações e receba feedback diretamente do professor Cleyton Henrique, especialista com mais de 15 anos de experiência em eletrônica inverter.</p>
            </div>

            <div className="benefit-card">
              <SearchIcon />
              <h3>Materiais exclusivos</h3>
              <p>PDFs, amostras, vídeos e exercícios enviados no grupo, preparados para que você aprenda na prática, economizando tempo e erros comuns de iniciantes.</p>
            </div>

            <div className="benefit-card">
              <DollarIcon />
              <h3>Notificações de lives e eventos</h3>
              <p>Receba alertas instantâneos sobre lives, workshops e novas aulas, garantindo que você participe de tudo em primeira mão e não perca nenhum conteúdo importante.</p>
            </div>

            <div className="benefit-card">
              <SmartphoneIcon />
              <h3>Ferramentas básicas que todo técnico precisa ter</h3>
              <p>LLista completa de equipamentos essenciais para começar, com dicas de uso e recomendações do especialista para acelerar seu aprendizado e prática.</p>
            </div>


            <div className="benefit-card">
              <CheckIcon />
              <h3>Comunidade ativa</h3>
              <p>Troque experiências, tire dúvidas e compartilhe conquistas com outros alunos e profissionais, aumentando sua confiança e conhecimento na prática diária.</p>
            </div>
          </div>


          <div className="text-center">
            <Button
              onClick={handleWhatsAppClick}
              className="btn-secondary"
            >
              👉 Quero Garantir Minha Vaga no Grupo!
            </Button>
          </div>
        </div>
      </section>

      {/* Seção de Autoridade */}
      <section className="authority-section">
        <div className="container">
          <h2 className="section-title white">
            Quem É Seu Mentor
          </h2>

          <div className="authority-content">
            <div className="authority-card">
              <AwardIcon />
              <h3><em>Cleyton Henrique (POSSO COLOCAR UMA FOTO SUA AQUI, BEM BONITÃO)</em></h3>
              <p>
                Especialista com mais de 15 anos de experiência em eletrônica de placas inverter.
                Ele estará no grupo compartilhando materiais, tirando dúvidas e fazendo lives exclusivas.
              </p>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number orange">100%</div>
                  <div className="stat-label">Dedicação</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number cyan">500+</div>
                  <div className="stat-label">Reparos concluídos com sucesso</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number yellow">98%</div>
                  <div className="stat-label">Taxa de Sucesso</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      

      {/* Call-to-Action Final */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">
            Sua Nova Carreira Começa Agora!
          </h2>

          <p className="cta-text">
            Não deixe mais um dia passar sem dar o primeiro passo rumo à sua independência financeira.
            Junte-se a centenas de pessoas que já transformaram suas vidas com a eletrônica.
          </p>

          <div className="social-proof">

            <div className="social-proof-number"><strong>NÃO PERCA,</strong> entre no grupo e comece a aprender hoje mesmo, recebendo conteúdos e dicas antes de todo mundo.</div>
          </div>

          <Button
            onClick={handleWhatsAppClick}
            className="btn-final btn-bounce"
          >
            👉 Entrar no Grupo Agora!
          </Button>

          <p className="guarantees">
            ✅ 100% Gratuito | ✅ Professor prático e confiável | ✅ Resultados Garantidos
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <img src={logo} alt="Dr. Inverter" className="footer-logo" />
          <p className="footer-text">
            © 2025 Dr. Inverter - Solução em Placas Eletrônicas. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Botão Flutuante Mobile */}
      <div className="mobile-cta">
        <Button
          onClick={handleWhatsAppClick}
          className="btn-mobile btn-pulse"
        >
          💬 Entrar no WhatsApp Agora!
        </Button>
      </div>
    </div>
  )
}

export default App
