import { Link } from "react-router-dom";
import Header from "../../layout/header/Header";
import Footer from "../../layout/footer/footer";
import Card from "../../components/card/Card";
import Reveal from "../../components/animations/Reveal";
import { HOME_CONSTANTS } from "../../constants/homeConstants";
import { useAuth } from "../../context/Context";
import { scrollToSection } from "../../utils/scrollToSection";
import './homeStyle.scss'

const Home = () => {

  const { userRole } = useAuth();
  const isLogIn = userRole !== null && userRole !== undefined;

  return (
    <>
      <Header />
      <main>
        <section id='hero' className='hero'>
          <div className='hero-overlay'>
            <h1>{HOME_CONSTANTS.hero.title}</h1>
            <p>{HOME_CONSTANTS.hero.description}</p>
            <button onClick={() => scrollToSection('features')}>{HOME_CONSTANTS.hero.contentButtonText}</button>
          </div>
        </section>

        <section id='features' className='features'>
          <h1>{HOME_CONSTANTS.features.title}</h1>
          <div className='cards-container'>
            {HOME_CONSTANTS.features.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.12}>
                <Card title={item.title} description={item.description} />
              </Reveal>
            ))}
          </div>
          <div className='home-cta'>
            <Link to={isLogIn ? '/dashboard' : '/signup'} className='home-cta-link'>
              {isLogIn ? HOME_CONSTANTS.cta.signedIn : HOME_CONSTANTS.cta.signedOut}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Home
