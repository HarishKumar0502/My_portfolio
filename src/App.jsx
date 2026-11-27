import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Stack from './components/Stack'
import GitHub from './components/GitHub'
import Contact from './components/Contact'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <MotionConfig reducedMotion="user">
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-volt" />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main className="relative isolate">
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Experience />
        <Stack />
        <GitHub />
      </main>
      <Contact />
    </MotionConfig>
  )
}
