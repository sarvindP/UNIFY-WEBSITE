import Hero from '../sections/Hero';
import Marquee from '../sections/Marquee';
import Clients from '../sections/Clients';
import Industries from '../sections/Industries';
import ServicesOverview from '../sections/ServicesOverview';
import ProcessTeaser from '../sections/ProcessTeaser';
import FeaturedWork from '../sections/FeaturedWork';
import BrandEssence from '../sections/BrandEssence';

import Team from '../sections/Team';
import FAQ from '../sections/FAQ';
import Testimonials from '../sections/Testimonials';
import SEO from '../components/SEO';

const Home = () => {
    return (
        <>
            <SEO
                title="Digital Growth Partners"
                description="Unify Agency is a leading digital agency in Nadapuram, Kozhikode, specialized in premium branding, web design, and digital marketing strategies."
                keywords="Branding Agency Nadapuram, Web Design Kozhikode, Digital Marketing Kerala, Unify Agency, Nadapuram Business Growth"
            />
            <Hero />
            <Marquee />
            <Clients />
            <Industries />
            <ServicesOverview />
            <ProcessTeaser />
            <FeaturedWork />
            <BrandEssence />
            <Testimonials />
            <Team />
            <FAQ />
        </>
    );
};

export default Home;
