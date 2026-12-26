import { Navbar } from '@/components/dev/layout/Navbar'
import { Hero } from '@/components/dev/sections/Hero'
import { Contents } from '@/components/dev/sections/Contents'
import { About } from '@/components/dev/sections/About'
import { Experience } from '@/components/dev/sections/Experience'
import { Education } from '@/components/dev/sections/Education'
import Skills from '@/components/dev/sections/Skills'
import { Projects } from '@/components/dev/sections/Projects'
import { Hobbies } from '@/components/dev/sections/Hobbies'
import { Contact } from '@/components/dev/sections/Contact'
import { Footer } from '@/components/dev/layout/Footer'

export default function DevPage() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Contents />
                <About />
                <Experience />
                <Education />
                <Skills />
                <Projects />
                <Hobbies />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
