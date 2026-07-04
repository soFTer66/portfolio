import { AppProvider } from './context/AppContext'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Skills } from './components/Skills/Skills'
import { Projects } from './components/Projects/Projects'
import { Contacts } from './components/Contacts/Contacts'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <AppProvider>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </AppProvider>
  )
}

export default App
