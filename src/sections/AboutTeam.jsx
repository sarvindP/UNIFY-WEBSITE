import sarvindImg from '../assets/photos/sarvind.jpg';
import ghanashyamImg from '../assets/photos/genazzam.jpg';
import abhiramImg from '../assets/photos/abhiram.png';
import gauthamImg from '../assets/photos/gautham.jpeg';

const TeamCard = ({ image, name, role, link }) => {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group cursor-pointer"
            data-cursor-text={`Hi!! I'm ${name}`}
        >
            {/* Image Section */}
            <div className="w-full aspect-[4/5] overflow-hidden mb-[-20px] relative z-0">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                />
            </div>

            {/* Info Card */}
            <div className="relative z-10 w-[90%] bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-4 text-center shadow-lg transform transition-transform duration-300 group-hover:scale-105">
                <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
                <p className="text-xs font-medium text-white/90 uppercase tracking-wide">{role}</p>
            </div>
        </a>
    );
};

export default function AboutTeam() {
    const team = [
        {
            name: "Sarvind Up",
            role: "Founder of UNIFY AGENCY",
            image: sarvindImg,
            link: "https://www.instagram.com/ssarvind.dev/"
        },
        {
            name: "Ghanashyam",
            role: "Co-founder of UNIFY AGENCY",
            image: ghanashyamImg,
            link: "https://www.instagram.com/ganazaam/"
        },
        {
            name: "Abhiram S",
            role: "SEO Expert",
            image: abhiramImg,
            link: "https://www.instagram.com/abhhira.mm/"
        },
        {
            name: "Gautham Hareesh",
            role: "Editor, Photographer & Videographer",
            image: gauthamImg,
            link: "https://www.instagram.com/gauthhm.m/"
        }
    ];

    return (
        <section className="py-24 px-6 container mx-auto bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-4xl mx-auto">
                {team.map((member, index) => (
                    <TeamCard key={index} {...member} />
                ))}
            </div>
        </section>
    );
}
