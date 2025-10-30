import { useState, useEffect } from 'react'
import logo from './assets/logo.jpg'
import mentorPhoto from './assets/mentorPhoto.jpeg'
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
    window.open('https://pay.hotmart.com/N102376798O', '_blank')
    alert('🎉 Parabéns! Você será redirecionado para a página de pagamento seguro.')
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
              <span className="gradient-text"> O ÚNICO CURSO COMPLETO de Reparo e Análise de Placas Eletrônicas Inverter</span>
            </h1>
            <h1 className="hero-subtitle">Domine a eletrônica Inverter do zero ao avançado e se torne um técnico de alta performance e lucratividade. Vagas limitadas!</h1>

            <Button
              onClick={handleWhatsAppClick}
              className="btn-primary btn-pulse"
            >
              👉 QUERO GARANTIR MINHA VAGA NO CURSO!
            </Button>
          </div>
        </div>
      </section>

      {/* Seção de Urgência */}
      <section className="urgency-section">
        <div className="container">
          <h2 className="section-title white">
            ⏰ VAGAS LIMITADAS! GARANTA A SUA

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
            O preço promocional e os bônus exclusivos acabam em:
          </p>
        </div>
      </section>

      {/* O Que Você Vai Aprender */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title white">
            O Que Você Vai Aprender No Curso:
          </h2>

          <div className="benefits-grid">

            <div className="benefit-card">
              <TargetIcon />
              <h3>Diagnóstico Rápido e Preciso</h3>
              <p>Aprenda a identificar falhas em minutos, usando apenas multímetro e osciloscópio, economizando tempo e garantindo o serviço.</p>
            </div>

            <div className="benefit-card">
              <WrenchIcon />
              <h3>Reparo em Fontes Chaveadas e Placas Inverter</h3>
              <p>Domine as técnicas de reparo em fontes, circuitos de potência (IGBTs/MOSFETs) e microcontroladores, resolvendo 99% dos defeitos.</p>
            </div>

            <div className="benefit-card">
              <SearchIcon />
              <h3>Análise de Esquemas e Componentes</h3>
              <p>Entenda o funcionamento de cada componente (capacitores, resistores, diodos, etc.) e saiba ler e interpretar qualquer esquema elétrico.</p>
            </div>

            <div className="benefit-card">
              <DollarIcon />
              <h3>Aulas Práticas e Foco na Lucratividade</h3>
              <p>Conteúdo 100% prático, focado em reparos reais. Aprenda a cobrar o preço justo e a aumentar sua margem de lucro em cada serviço.</p>
            </div>

            <div className="benefit-card">
              <SmartphoneIcon />
              <h3>Suporte Contínuo e Comunidade Exclusiva</h3>
              <p>Tenha acesso direto ao professor e a uma comunidade de alunos para tirar dúvidas e trocar experiências, mesmo após o término do curso.</p>
            </div>


            <div className="benefit-card">
              <CheckIcon />
              <h3>Bônus Exclusivos de Lançamento</h3>
              <p>Garanta dois anos de acesso ilimitado ao curso e todo o material extra sem custo adicional.</p>
            </div>
          </div>


          <div className="text-center">
            <Button
              onClick={handleWhatsAppClick}
              className="btn-secondary"
            >
              👉 QUERO ME INSCREVER NO CURSO AGORA!
            </Button>
          </div>
        </div>
      </section>

      {/* Seção de Autoridade */}
      <section className="authority-section">
        <div className="container">
          <h2 className="section-title white">
            Seu Professor e Mentor
          </h2>

          <div className="authority-content">
            <div className="authority-card">
              <img src={mentorPhoto} alt="Cleyton Henrique, o Dr. Inverter" className="mentor-photo" />
              <AwardIcon />
              <h3><em>Cleyton Henrique, o Dr. Inverter</em></h3>
              <p>
                Especialista em eletrônica de placas inverter.
                Com muitos anos de experiência, Cleyton Henrique consertou realizou análises inúmeras placas. Ele será seu guia nessa jornada, rumo a uma nova profissão!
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
            Transforme Sua Carreira e Sua Renda!
          </h2>

          <p className="cta-text">
            Chega de perder serviço por não saber diagnosticar. Invista em você e se torne a referência em placas eletrônicas na sua região.
          </p>

          <div className="social-proof">

            <div className="social-proof-number"><strong>Por apenas 12x de R$ 123,80 ou</strong> <span style={{ fontSize: '20px' }}> R$ 1.197,00 à vista. </span>
            </div>
          </div>

          <Button
            onClick={handleWhatsAppClick}
            className="btn-final btn-bounce"
          >
            👉 GARANTIR MINHA VAGA E ACESSAR OS BÔNUS!
          </Button>

          <p className="guarantees">
            ✅ Acesso Imediato | ✅ Certificado de Conclusão | ✅ 7 Dias de Garantia Incondicional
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
          QUERO GARANTIR MINHA VAGA!
        </Button>
      </div>
    </div>
  )
}

export default App
