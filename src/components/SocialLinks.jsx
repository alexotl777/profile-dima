import { useEffect } from "react";
import { Github, Send, Mail, MapPin, ExternalLink } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const socialLinks = [
  {
    name: "Telegram",
    displayName: "Написать в Telegram",
    subText: "@nne_d1ma",
    icon: Send,
    url: "https://t.me/nne_d1ma",
    color: "#27A7E7",
    gradient: "from-[#27A7E7] to-[#1C8CD8]",
    isPrimary: true,
  },
  {
    name: "Email",
    displayName: "Email",
    subText: "da.otlivan@yandex.ru",
    icon: Mail,
    url: "mailto:da.otlivan@yandex.ru",
    color: "#E5E7EB",
    gradient: "from-[#6B7280] to-[#9CA3AF]",
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: "@alexotl777",
    icon: Github,
    url: "https://github.com/alexotl777",
    color: "#ffffff",
    gradient: "from-[#333] to-[#24292e]",
  },
  {
    name: "Location",
    displayName: "Москва",
    subText: "Россия",
    icon: MapPin,
    url: "https://t.me/nne_d1ma",
    color: "#F87171",
    gradient: "from-[#7C3AED] to-[#EC4899]",
  },
];

const LinkCard = ({ link, delay = 0, compact = false }) => (
  <a
    href={link.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500"
    data-aos="fade-up"
    data-aos-delay={delay}
  >
    <div
      className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${link.gradient}`}
    />

    <div className="relative flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-30"
        style={{ backgroundColor: link.color }}
      />
      <div className="relative p-2 rounded-lg">
        <link.icon
          className="w-5 h-5 transition-all duration-500 group-hover:scale-110"
          style={{ color: link.color }}
        />
      </div>
    </div>

    <div className="flex flex-col min-w-0">
      <span className={`${compact ? "text-sm" : "text-lg"} font-bold text-gray-200 group-hover:text-white transition-colors duration-300`}>
        {link.displayName}
      </span>
      <span className="text-xs sm:text-sm text-gray-400 truncate group-hover:text-gray-300 transition-colors duration-300">
        {link.subText}
      </span>
    </div>

    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2" />
  </a>
);

const SocialLinks = () => {
  const primary = socialLinks.find((link) => link.isPrimary);
  const secondary = socialLinks.filter((link) => !link.isPrimary);

  useEffect(() => {
    AOS.init({ offset: 10 });
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 py-8 backdrop-blur-xl">
      <h3
        className="text-xl font-semibold text-white mb-6 flex items-center gap-2"
        data-aos="fade-down"
      >
        <span className="inline-block w-8 h-1 bg-indigo-500 rounded-full"></span>
        Связаться со мной
      </h3>

      <div className="flex flex-col gap-4">
        <LinkCard link={primary} delay={100} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {secondary.slice(0, 2).map((link, index) => (
            <LinkCard key={link.name} link={link} delay={200 + index * 100} compact />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {secondary.slice(2).map((link, index) => (
            <LinkCard key={link.name} link={link} delay={400 + index * 100} compact />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;
