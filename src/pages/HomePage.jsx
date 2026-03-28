import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { List, X, WhatsappLogo, Star, ArrowDown, Translate, ChatsCircle, UsersThree, Trophy, MapPin, Clock, Phone, GoogleLogo, ArrowRight, GlobeSimple, BookOpen, Headphones } from '@phosphor-icons/react'

const cursos = [
  { icon: GlobeSimple, title: 'Inglês', desc: 'Do básico ao avançado. Aulas práticas focadas em conversação e fluência real.' },
  { icon: Translate, title: 'Espanhol', desc: 'Espanhol para o dia a dia e para negócios. Turmas reduzidas e dinâmicas.' },
  { icon: BookOpen, title: 'Preparatórios', desc: 'TOEFL, IELTS, Cambridge e outros exames de proficiência com alta taxa de aprovação.' },
  { icon: ChatsCircle, title: 'Business English', desc: 'Inglês corporativo para profissionais que precisam de resultados rápidos.' },
  { icon: Headphones, title: 'Aulas Individuais', desc: 'Plano 100% personalizado ao seu ritmo, objetivos e disponibilidade.' },
  { icon: UsersThree, title: 'Turmas Reduzidas', desc: 'Máximo 6 alunos por turma para garantir atenção individual e prática intensiva.' },
]

const reviews = [
  { name: 'Rafael D.', text: 'Escola incrível! Turmas pequenas fazem toda a diferença. Em 6 meses já estava tendo conversas fluentes.', stars: 5 },
  { name: 'Beatriz M.', text: 'Metodologia excelente e professores muito qualificados. A melhor escola de idiomas que já frequentei.', stars: 5 },
  { name: 'Lucas S.', text: 'Passei no TOEFL com nota acima do esperado. O preparatório da FX é muito bem estruturado.', stars: 5 },
]

function S({ children, id, bg = '#FAFBFF', style = {} }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ padding: 'clamp(80px, 10vw, 140px) 40px', background: bg, ...style }}>{children}</motion.section>
}

export default function HomePage() {
  const [sc, setSc] = useState(false)
  const [mo, setMo] = useState(false)
  useEffect(() => { const h = () => setSc(window.scrollY > 50); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])

  return (<>
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: sc ? '10px 0' : '18px 0', background: sc ? 'rgba(250,251,255,0.95)' : 'rgba(250,251,255,0.5)', backdropFilter: 'blur(20px)', transition: 'all 0.4s' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: '#1E1E2F' }}>FX<span style={{ color: '#4F46E5' }}>.</span></a>
        <div className="nd" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {['Cursos', 'Método', 'Avaliações', 'Contato'].map(l => <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, color: '#666', fontWeight: 500 }}>{l}</a>)}
          <a href="https://wa.me/554899900011?text=Olá!%20Gostaria%20de%20agendar%20uma%20aula%20experimental%20na%20FX%20Idiomas." style={{ padding: '10px 24px', background: '#4F46E5', color: '#fff', fontSize: 12, fontWeight: 600, borderRadius: 8 }}>Aula Grátis</a>
        </div>
        <button className="mb" onClick={() => setMo(!mo)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}>{mo ? <X size={24} /> : <List size={24} />}</button>
      </div>
      {mo && <div style={{ position: 'fixed', inset: 0, background: 'rgba(250,251,255,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <button onClick={() => setMo(false)} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', cursor: 'pointer' }}><X size={28} /></button>
        {['Cursos', 'Método', 'Contato'].map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMo(false)} style={{ fontSize: 24, fontWeight: 600, color: '#1E1E2F' }}>{l}</a>)}
      </div>}
      <style>{`@media(max-width:768px){.nd{display:none!important}.mb{display:block!important}}`}</style>
    </nav>

    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(160deg, #FAFBFF 0%, #EEF0FF 40%, #E8ECFF 100%)', padding: '140px 40px 80px', textAlign: 'center', position: 'relative' }}>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', padding: '8px 20px', borderRadius: 30, marginBottom: 28, boxShadow: '0 2px 12px rgba(79,70,229,0.1)' }}>
        <Trophy size={16} weight="fill" color="#4F46E5" /><span style={{ fontSize: 13, fontWeight: 600, color: '#4F46E5' }}>5.0 estrelas</span><span style={{ fontSize: 13, color: '#888' }}>· 74 avaliações</span>
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }} style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 700, color: '#1E1E2F', lineHeight: 1.1, maxWidth: 700 }}>
        Fale o mundo<span style={{ color: '#4F46E5' }}>.</span><br />Comece pela <span style={{ color: '#4F46E5' }}>FX</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ fontSize: 17, color: '#666', maxWidth: 480, lineHeight: 1.8, marginTop: 24 }}>
        Escola boutique de idiomas no Centro de Florianópolis. Turmas reduzidas, metodologia personalizada e resultados reais.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} style={{ display: 'flex', gap: 14, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href="https://wa.me/554899900011?text=Olá!%20Gostaria%20de%20agendar%20uma%20aula%20experimental." style={{ padding: '16px 36px', background: '#4F46E5', color: '#fff', fontSize: 14, fontWeight: 600, borderRadius: 10, display: 'inline-flex', alignItems: 'center', gap: 10 }}><WhatsappLogo size={18} weight="fill" /> Aula Experimental Grátis</a>
        <a href="#cursos" style={{ padding: '16px 36px', border: '2px solid #4F46E5', color: '#4F46E5', fontSize: 14, fontWeight: 600, borderRadius: 10 }}>Ver Cursos</a>
      </motion.div>
    </section>

    <S id="cursos" bg="#fff">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', color: '#4F46E5', marginBottom: 12, fontWeight: 600, textAlign: 'center' }}>Cursos</p>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1E1E2F', marginBottom: 60, textAlign: 'center' }}>Aprenda com <span style={{ color: '#4F46E5' }}>quem ensina de verdade</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {cursos.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ padding: 28, background: '#FAFBFF', borderRadius: 12, border: '1px solid rgba(79,70,229,0.06)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(79,70,229,0.2)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(79,70,229,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}>
              <c.icon size={28} weight="duotone" color="#4F46E5" style={{ marginBottom: 14 }} />
              <h3 style={{ fontSize: 18, color: '#1E1E2F', marginBottom: 8, fontWeight: 600 }}>{c.title}</h3>
              <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7 }}>{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="método" bg="#1E1E2F">
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: 32 }}>Por que a <span style={{ color: '#4F46E5' }}>FX</span>?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, marginTop: 48 }}>
          {[{ n: '5.0', d: 'Rating perfeito' }, { n: '6', d: 'Alunos por turma' }, { n: '9h-22h', d: 'Horário flexível' }].map((s, i) => (
            <div key={i}><p style={{ fontSize: 40, fontWeight: 700, color: '#4F46E5' }}>{s.n}</p><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{s.d}</p></div>
          ))}
        </div>
        <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.9, marginTop: 40, maxWidth: 550, margin: '40px auto 0' }}>
          Na FX, acreditamos que aprender um idioma é sobre prática, não teoria. Turmas reduzidas garantem que cada aluno fale, ouça e pense no novo idioma desde a primeira aula. Metodologia comunicativa com materiais atualizados.
        </p>
      </div>
    </S>

    <S id="avaliações" bg="#FAFBFF">
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(79,70,229,0.08)', padding: '8px 20px', borderRadius: 30, marginBottom: 16 }}>
            <GoogleLogo size={16} weight="bold" color="#4F46E5" /><span style={{ fontSize: 13, fontWeight: 600 }}>5.0 · 74 avaliações</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1E1E2F' }}>O que dizem nossos <span style={{ color: '#4F46E5' }}>alunos</span></h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ padding: 28, background: '#fff', borderRadius: 12, border: '1px solid rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>{[...Array(r.stars)].map((_, j) => <Star key={j} size={14} weight="fill" color="#4F46E5" />)}</div>
              <p style={{ fontSize: 15, color: '#1E1E2F', lineHeight: 1.7, marginBottom: 14 }}>"{r.text}"</p>
              <p style={{ fontSize: 12, color: '#888', fontWeight: 500 }}>{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </S>

    <S id="contato" bg="#1E1E2F">
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', marginBottom: 16 }}>Comece <span style={{ color: '#4F46E5' }}>agora</span></h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 40 }}>Agende sua aula experimental gratuita e descubra a diferença da FX.</p>
        <a href="https://wa.me/554899900011?text=Olá!%20Gostaria%20de%20agendar%20uma%20aula%20experimental%20gratuita." style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '18px 48px', background: '#4F46E5', color: '#fff', borderRadius: 10, fontSize: 15, fontWeight: 600 }}><WhatsappLogo size={22} weight="fill" /> Agendar Aula Grátis</a>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div><MapPin size={20} weight="light" color="#4F46E5" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#fff' }}>Rua Padre Roma, 404</p><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Centro — Florianópolis/SC</p></div>
          <div><Clock size={20} weight="light" color="#4F46E5" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#fff' }}>Seg — Sex</p><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>9h às 22h</p></div>
          <div><Phone size={20} weight="light" color="#4F46E5" style={{ marginBottom: 8 }} /><p style={{ fontSize: 14, color: '#fff' }}>(48) 99900-0011</p></div>
        </div>
      </div>
    </S>

    <footer style={{ padding: '32px 40px', background: '#141420' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>FX<span style={{ color: '#4F46E5' }}>.</span></p>
        <Link to="/manual-da-marca" style={{ fontSize: 11, color: '#4F46E5', letterSpacing: 2, textTransform: 'uppercase' }}>Manual da Marca</Link>
      </div>
      <p style={{ maxWidth: 1200, margin: '16px auto 0', fontSize: 11, color: 'rgba(255,255,255,0.2)', textAlign: 'center' }}>FX Idiomas — Centro — Florianópolis/SC</p>
    </footer>

    <motion.a href="https://wa.me/554899900011?text=Olá!%20Gostaria%20de%20agendar%20uma%20aula." target="_blank" rel="noopener" animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }} style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 1000, width: 56, height: 56, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(37,211,102,0.35)' }}><WhatsappLogo size={28} weight="fill" color="#fff" /></motion.a>
  </>)
}
