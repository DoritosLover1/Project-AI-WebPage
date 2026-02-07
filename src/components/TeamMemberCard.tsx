import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

interface TeamMemberCardProps {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  github: string;
  instagram: string;
  variant?: "desktop" | "mobile";
}

export default function TeamMemberCard({
  name,
  role,
  image,
  linkedin,
  github,
  instagram,
  variant = "desktop",
}: TeamMemberCardProps) {
  const isDesktop = variant === "desktop";

  return (
    <div
      className={`
        special_information_card special_hover_nav card_hover_effect
        flex flex-col items-center text-center rounded-2xl bg-white/5 backdrop-blur-md
        ${isDesktop ? "p-6 hover:bg-white/10 transition-all duration-300" : "p-5"}
      `}
    >
      <img
        src={image}
        alt={name}
        className={`
          rounded-full object-cover select-none
          ${isDesktop ? "w-32 h-32 mb-4" : "w-28 h-28 mb-3"}
        `}
        style={{
          boxShadow: "0 0 0 2px var(--color-primary-400)",
        }}
      />

      <h3
        className={`
          font-bold special_text_main_hover mb-1
          ${isDesktop ? "text-lg" : "text-base"}
        `}
      >
        {name}
      </h3>

      <p
        className={`
          special_text_body_hover
          ${isDesktop ? "text-sm mb-4" : "text-xs mb-3"}
        `}
      >
        {role}
      </p>

      <div className={`flex gap-4 ${isDesktop ? "text-xl" : "text-lg"}`}>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} LinkedIn`}
          className="special_text_body_hover hover:text-primary-400 transition-colors"
        >
          <FaLinkedin />
        </a>

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} GitHub`}
          className="special_text_body_hover hover:text-primary-400 transition-colors"
        >
          <FaGithub />
        </a>

        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} Instagram`}
          className="special_text_body_hover hover:text-primary-400 transition-colors"
        >
          <FaInstagram />
        </a>
      </div>
    </div>
  );
}
