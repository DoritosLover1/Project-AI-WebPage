import { FaGithub, FaEnvelope,} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="flex justify-center pb-3 px-4">
      <div
        className="
          special_hover_nav
          special_information_card
          rounded-2xl
          px-8 py-6
          text-center
          max-w-2xl
          w-full
        "
      >
        <div className="flex justify-center gap-6 mb-4">
          <a
            href="https://github.com/your-repo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="special_hover p-3 rounded-full hover:bg-white/10 transition-all special_text_body_hover"
          >
            <FaGithub className="w-5 h-5" />
          </a>

          <a
            href="mailto:info@checkturk.com"
            aria-label="Email"
            className="special_hover p-3 rounded-full hover:bg-white/10 transition-all special_text_body_hover"
          >
            <FaEnvelope className="w-5 h-5" />
          </a>
        </div>

        <p className="text-sm special_text_secondary_hover">
          © {new Date().getFullYear()} CHECK-TÜRK. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
