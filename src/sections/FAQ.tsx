import { useEffect, useRef } from 'react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Accordion from '../components/Accordion'
import Reveal from '../components/Reveal'
import createAccountVideo from '../assets/videos/crear-cuenta-academy.mp4'
import createAccountPoster from '../assets/videos/crear-cuenta-academy.jpg'

// El video no se descarga hasta que la persona le da reproducir (preload="none" con portada) y se detiene al cerrar la pregunta
function CreateAccountVideo({ isOpen }: { isOpen: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!isOpen) videoRef.current?.pause()
  }, [isOpen])

  return (
    <div inert={!isOpen} className="mt-4 max-w-xl overflow-hidden rounded-xl border border-line bg-ink shadow-sm">
      <video
        ref={videoRef}
        src={createAccountVideo}
        poster={createAccountPoster}
        controls
        playsInline
        preload="none"
        aria-label="Video: cómo crear tu cuenta en Willay Academy, paso a paso"
        className="aspect-video w-full"
      />
    </div>
  )
}

const faqs = [
  {
    question: '¿Qué tipo de instituciones pueden usar el sistema?',
    answer:
      'Para instituciones educativas peruanas de cualquier tamaño: jardines, institutos y centros educativos. Activamos solo los módulos que necesitas, como notas y libretas, conducta o convivencia',
  },
  {
    question: '¿Funciona también para docentes, personal o empresas?',
    answer:
      'Hoy Willay registra la asistencia de los estudiantes. La asistencia de docentes, personal y empresas pequeñas está en desarrollo: escríbenos y te avisamos cuando esté lista',
  },
  {
    question: '¿Funciona desde celulares?',
    answer:
      'Sí. Puedes usar Willay desde el navegador de cualquier dispositivo (computadora, tablet o celular) sin instalar nada. Además, hay una app para Android disponible en Google Play; la versión para iPhone llegará próximamente',
  },
  {
    question: '¿Cómo funciona el control de asistencia?',
    answer:
      'Cada estudiante usa una tarjeta RFID o su código QR. Al ingresar, pasa la tarjeta por el lector o el personal escanea el QR con el celular, y Willay registra la hora y marca puntualidad o tardanza según los turnos de la institución',
  },
  {
    question: '¿Los apoderados reciben alertas?',
    answer:
      'Sí. Reciben un aviso en la plataforma y, con la app Android, también en el celular, en cada ingreso y salida. Lo mismo con un comunicado nuevo',
  },
  {
    question: '¿Cómo funcionan las notas y libretas?',
    answer:
      'Es un módulo opcional. El tutor sube la libreta oficial (escaneada o en PDF) cada bimestre y los apoderados la consultan y descargan cuando quieran',
  },
  {
    question: '¿La información está protegida?',
    answer:
      'Sí. Todo viaja cifrado (HTTPS), las contraseñas están cifradas y los datos de cada institución están aislados de los demás. El administrador puede revisar quién hizo cada cambio y Willay cumple la Ley N.° 29733 de Protección de Datos Personales del Perú',
  },
  {
    question: '¿Se necesita comprar equipos especiales?',
    answer:
      'Depende de cómo registres la asistencia. Con lectores RFID se necesitan los lectores y las tarjetas, que se coordinan en la implementación. Sin ellos, también puedes escanear el código QR de cada estudiante con un celular con la app Android',
  },
  {
    question: '¿Puedo solicitar una demostración?',
    answer:
      'Claro. Escríbenos por WhatsApp o correo y coordinamos una demostración sin costo, adaptada a la realidad de tu institución',
  },
  {
    question: '¿Cómo creo mi cuenta en Willay Academy?',
    answer: (isOpen: boolean) => (
      <>
        Entra a la sección Academia de esta página, toca Crear cuenta, completa tus datos y escribe el código de
        verificación que te llega a tu correo. Mira el paso a paso en este video de 44 segundos
        <CreateAccountVideo isOpen={isOpen} />
      </>
    ),
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Preguntas frecuentes" title="Todo lo que quieres saber antes de empezar" />
          </Reveal>

          <Reveal delay={100} className="mt-12">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
