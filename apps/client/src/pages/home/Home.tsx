import { Link } from "react-router-dom";
import Header from "../../layout/header/Header";
import Footer from "../../layout/footer/footer";
import Card from "../../components/card/Card";
import Reveal from "../../components/animations/Reveal";
import { useAuth } from "../../context/Context";
import { useLanguage } from "../../context/LanguageContext";
import { scrollToSection } from "../../utils/scrollToSection";
import './homeStyle.scss'

const Home = () => {

  const { userRole } = useAuth();
  const { t } = useLanguage();
  const isLogIn = userRole !== null && userRole !== undefined;

  return (
    <>
      <Header />
      <main>
        <section id='hero' className='hero'>
          <div className='hero-overlay'>
            <h1>{t.home.hero.title}</h1>
            <p>{t.home.hero.description}</p>
            <button onClick={() => scrollToSection('features')}>{t.home.hero.contentButtonText}</button>
          </div>
        </section>

        <section id='features' className='features'>
          <h1>{t.home.features.title}</h1>
          <div className='cards-container'>
            {t.home.features.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.12}>
                <Card title={item.title} description={item.description} />
              </Reveal>
            ))}
          </div>
          <div className='home-cta'>
            <Link to={isLogIn ? '/dashboard' : '/signup'} className='home-cta-link'>
              {isLogIn ? t.home.cta.signedIn : t.home.cta.signedOut}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Home
