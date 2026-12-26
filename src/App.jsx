import Navbar from './components/Navbar'
import Hero from './components/Hero'
import OurStory from './components/OurStory'
import Standard from './components/Standard'
import Collections from './components/Collections'
import Showroom from './components/Showroom'
import Craftsmanship from './components/Craftsmanship'
import EditorialCta from './components/EditorialCta'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#story">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <OurStory />
        <Standard />
        <Collections />
        <Showroom />
        <Craftsmanship />
        <EditorialCta />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
