import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import { LogoCloud } from './Components/TrustedBy'

const logos = [
  { src: '/logos/mayo-clinic.png',           alt: 'Mayo Clinic' },
  { src: '/logos/northwestern-medicine.png', alt: 'Northwestern Medicine' },
  { src: '/logos/brigham-womens.png',        alt: "Brigham and Women's Hospital" },
  { src: '/logos/providence.png',            alt: 'Providence' },
  { src: '/logos/memorial-hermann.png',      alt: 'Memorial Hermann' },
  { src: '/logos/loma-linda.png',            alt: 'Loma Linda University Health' },
  { src: '/logos/bjc-healthcare.png',        alt: 'BJC Healthcare' },
  { src: '/logos/sentara.png',               alt: 'Sentara' },
  { src: '/logos/ohio-health.png',           alt: 'OhioHealth' },
  { src: '/logos/hoag.png',                  alt: 'Hoag' },
  { src: '/logos/cone-health.png',           alt: 'Cone Health' },
  { src: '/logos/metro-health.png',          alt: 'Metro Health' },
  { src: '/logos/orthoindy.png',             alt: 'OrthoIndy' },
  { src: '/logos/carson-valley-health.png',  alt: 'Carson Valley Health' },
  { src: '/logos/arnot.png',                 alt: 'Arnot Health' },
]

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoCloud logos={logos} />
    </>
  )
}

export default App
