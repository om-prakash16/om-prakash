import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import Skills from '@/components/sections/Skills'
import Software from '@/components/sections/Software'
import Projects from '@/components/sections/Projects'
import Certifications from '@/components/sections/Certifications'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="relative bg-[#060611] min-h-screen">
      <Navbar />

      <Hero />
      <About />
      <Experience />
      <Skills />
      <Software />
      <Projects />
      <Certifications />
      <Footer />
    </main>
  )
}
