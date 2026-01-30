import sarvindImg from '../assets/photos/sarvind.jpg';
import ghanashyamImg from '../assets/photos/genazzam.jpg';

const TeamCard = ({ image, name, role, description, link }) => {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden group cursor-trigger block"
            data-cursor-text={`Hi!! I'm ${name}`}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${image})` }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#5b55fa] to-transparent opacity-90" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                <h3 className="text-3xl font-bold mb-1">{name}</h3>
                <p className="text-lg font-medium opacity-90 mb-4">{role}</p>
                <p className="text-sm leading-relaxed opacity-80 max-w-sm">
                    {description}
                </p>
            </div>
        </a>
    );
};

export default function Team() {
    const team = [
        {
            name: "Sarvind Up",
            role: "Design & Technology",
            description: "Visionary technologist merging aesthetic purity with code. Leading the digital direction of Unify.",
            image: sarvindImg,
            link: "https://www.instagram.com/ssarvind.dev/"
        },
        {
            name: "Ghanashyam",
            role: "Sales & Growth",
            description: "Strategist focused on scaling brands and building lasting partnerships. Driving the growth engine of Unify.",
            image: ghanashyamImg,
            link: "https://www.instagram.com/ganazaam/"
        }
    ];

    return (
        <section className="py-20 px-6 container mx-auto text-foreground">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {team.map((member, index) => (
                    <TeamCard key={index} {...member} />
                ))}
            </div>
        </section>
    );
}
