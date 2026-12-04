import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Library, ListChecks, Smartphone } from 'lucide-react'
import Button from '../components/Button'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ACADEMY_COURSE_URL, ACADEMY_REGISTER_URL } from '../lib/constants'
import maxStudying from '../assets/academy/max-estudia.svg'

// Lo que vale para toda la Academia, sea cual sea el curso
const points = [
  { icon: Library, text: 'Cursos de distintas materias que se van sumando' },
  { icon: ListChecks, text: 'Ejercicios con corrección al instante, sin instalar nada' },
  { icon: Smartphone, text: 'Aprende a tu ritmo en celular, tablet o computadora' },
]

// Cursos disponibles hoy, con sus cifras reales (el carrusel los muestra de a uno)
const courses = [
  { title: 'Ruta Excel Analista', summary: 'Desde cero hasta Power Query y VBA', stats: '17 bloques · 70 lecciones · 310 ejercicios' },
  { title: 'Python para Backend', summary: 'Desde cero hasta construir una API', stats: '9 bloques · 36 lecciones · 221 ejercicios' },
]

const COURSE_ROTATE_MS = 5500

// Una tarjeta a la vez, para no llenar la sección de texto. Pasa sola cada pocos segundos (se detiene con el mouse encima o al enfocarla,
// y no se mueve sola si la persona pidió menos movimiento), tiene flechas y puntos, y en el celular se desliza con el dedo
function CourseCarousel() {
  const [index, setIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)

  const goTo = (next: number) => setIndex((next + courses.length) % courses.length)

  useEffect(() => {
    const node = boxRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isPaused || !isInView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((current) => (current + 1) % courses.length), COURSE_ROTATE_MS)
    return () => clearInterval(id)
  }, [isPaused, isInView, index])

  return (
    <div
      ref={boxRef}
      role="group"
      aria-roledescription="carrusel"
      aria-label="Cursos de Willay Academy"
      className="mt-8 max-w-lg"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current
        touchStartX.current = null
        if (start === null) return
        const dx = event.changedTouches[0].clientX - start
        if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1))
      }}
    >
      {/* Las tarjetas comparten el mismo lugar: la sección no cambia de alto al pasar de una a otra */}
      <div className="grid">
        {courses.map((course, i) => (
          <article
            key={course.title}
            aria-hidden={i !== index}
            inert={i !== index}
            className={`col-start-1 row-start-1 rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-500 motion-reduce:transition-none ${
              i === index ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-4 opacity-0'
            }`}
          >
            <h3 className="text-2xl font-medium text-ink">{course.title}</h3>
            <p className="mt-2 text-ink-soft">{course.summary}</p>
            <p className="mt-3 text-sm font-medium text-brand-dark">{course.stats}</p>
          </article>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Curso anterior"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-brand-soft"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          {courses.map((course, i) => (
            <button
              key={course.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir a ${course.title}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-brand' : 'w-2 bg-ink-faint/40 hover:bg-ink-faint/70'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Curso siguiente"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-brand-soft"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function Academy() {
  return (
    <section id="academy" className="scroll-mt-6 py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Willay Academy"
            title="Aprende con Max tu guía de Willay"
            subtitle="Cursos interactivos con ejercicios, juegos y dibujos para todas las edades"
          />
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <Reveal>
            <ul className="flex flex-col gap-4">
              {points.map(({ icon: Icon, text }, index) => (
                <Reveal as="li" key={text} delay={index * 80} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-brand shadow-sm">
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="pt-1.5 text-ink-soft">{text}</span>
                </Reveal>
              ))}
            </ul>

            {/* Los cursos disponibles hoy, de a uno */}
            <CourseCarousel />

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={ACADEMY_REGISTER_URL} target="_blank" rel="noopener noreferrer" variant="primary" icon={ArrowRight} className="px-7 py-3.5">
                Crear cuenta
              </Button>
              <Button href={ACADEMY_COURSE_URL} target="_blank" rel="noopener noreferrer" variant="secondary" className="px-7 py-3.5">
                Ya tengo cuenta
              </Button>
            </div>
          </Reveal>

          {/* En celular la ilustración va primero (gancho visual) y los botones cierran la sección */}
          <Reveal delay={120} className="order-first lg:order-none">
            <div className="mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-[#fcfbf8] shadow-[0_18px_50px_-24px_rgba(23,24,26,0.35)]">
              <img
                src={maxStudying}
                alt="Max, tu guía de Willay, estudia en su escritorio junto a una repisa con libros de distintas materias"
                width={1200}
                height={1200}
                loading="lazy"
                decoding="async"
                className="aspect-[5/4] w-full object-cover object-[50%_18%]"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
