import Hero from '../sections/Hero';
import Marquee from '../sections/Marquee';
import Clients from '../sections/Clients';
import Industries from '../sections/Industries';
import ServicesOverview from '../sections/ServicesOverview';
import ProcessTeaser from '../sections/ProcessTeaser';
import FeaturedWork from '../sections/FeaturedWork';
import BrandEssence from '../sections/BrandEssence';
import Values from '../sections/Values';
import Team from '../sections/Team';
import FAQ from '../sections/FAQ';
import CallToAction from '../sections/CallToAction';

const Home = () => {
    return (
        <>
            <Hero />
            <Marquee />
            <Clients />
            <Industries />
            <ServicesOverview />
            <ProcessTeaser />
            <FeaturedWork />
            <BrandEssence />
            <Values />
            <Team />
            <FAQ />
            <CallToAction />
        </>
    );
};

export default Home;
