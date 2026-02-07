import "../App.css";

type CustomCardProps = {
  header: string;
  content: string;
  time: string;
  onClick?: () => void;
};

export default function CustomCardComponent({
  header,
  content,
  time,
  onClick,
}: CustomCardProps) {
  return (
    <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl p-8 mb-2">
      <h3 className="text-2xl font-extrabold special_text_main_hover">
        {header}
      </h3>

      <p className="text-base leading-relaxed special_text_body_hover">
        {content}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-sm special_text_body_hover">
          {time}
        </span>

        <button
          onClick={onClick}
          className="px-5 py-2 rounded-full font-semibold transition-all
          bg-white/20 hover:bg-white/30 backdrop-blur-md special_hover_card_button"
        >
          Detayları Gör
        </button>
      </div>
    </div>
  );
}