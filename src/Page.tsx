import "./App.css";
import type { Timestamp } from "firebase/firestore";
import type { Post } from "./types/Post";
import usePosts from "./hooks/usePosts";
import useTeamMembers from "./hooks/useTeamMembers";
import CustomCardComponent from "./components/CardComponent";
import TeamMemberCard from "./components/TeamMemberCard";
import { useNavigate } from "react-router-dom";

type PageProps = {
  rightPanel: "about" | null;
  setRightPanel: React.Dispatch<React.SetStateAction<"about" | null>>;
  isClosing: boolean;
  setIsClosing: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Page({
  rightPanel,
  setRightPanel,
  isClosing,
  setIsClosing,
}: PageProps) {
  const navigate = useNavigate();

    const {
    data: blogPosts = [],
    isLoading: loadingBlogPosts,
    } = usePosts();

    const {
    data: teamMembers = [],
    isLoading: loadingBlogPostsTeamMember,
    } = useTeamMembers();



  const sortedBlogPosts = blogPosts
    .filter((post): post is Post & { createdAt: Timestamp } => !!post.createdAt)
    .sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis())
    .slice(0, 2);
  
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col">

      <div className="relative z-10 flex flex-col flex-1">
        <main className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 px-3 pb-6">

            <div className="md:col-span-3 flex flex-col">
              <div className="special_hover_nav special_information_card rounded-3xl my-4 p-8">
                <h1 className="text-3xl md:text-5xl font-extrabold mb-4 special_text_main_hover">
                  CHECK-TÜRK
                </h1>
                <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl">
                  <h2 className="text-xl md:text-2xl font-semibold mb-2 special_text_secondary_hover">
                    Akıllı Bilimsel Haber Denetimi
                  </h2>
                  <p className="text-base md:text-lg leading-relaxed special_text_body_hover">
                    CHECK-TÜRK bir nevi haber denetim yapay zekâsıdır.
                    Verdiğiniz haber linkini dünya çapında tarar.
                  </p>
                </div>
              </div>

              <div className="special_hover_nav special_information_card rounded-3xl p-8 my-6">
                <h1 className="text-3xl md:text-5xl font-extrabold mb-6 special_text_main_hover">
                  GELİŞMELER
                </h1>
                <div className="flex flex-col gap-4">
                  {loadingBlogPosts && sortedBlogPosts.length === 0 && (
                    <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl">
                      <h2 className="text-xl md:text-2xl font-semibold mb-2 special_text_secondary_hover">
                        Yükleniyor...
                      </h2>
                      <p className="text-base md:text-lg leading-relaxed special_text_body_hover">
                        Size en güncel gelişmeleri getirmeye özen gösteriyoruz. Lütfen beklemede kalın
                        Gerçekten elmizden geldiğince size haberleri getirmeye
                      </p>
                    </div>
                  )}

                  {!loadingBlogPosts && sortedBlogPosts.length === 0 && (
                    <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl">
                      <h2 className="text-xl md:text-2xl font-semibold mb-2 special_text_secondary_hover">
                        Çok Üzgünüz
                      </h2>
                      <p className="text-base md:text-lg leading-relaxed special_text_body_hover">
                        Size verebileceğimiz bir gelişme bulunmamaktadır. En yakın zamanda size
                        verebileceğimiz bir gelişme illaki olacaktır. Beklemede kalın.
                      </p>
                    </div>
                  )}

                  {!loadingBlogPosts &&
                    sortedBlogPosts.map((post) => (
                      <div key={post.id}>
                        <CustomCardComponent
                          header={post.title}
                          content={post.description}
                          time={post.createdAt.toDate().toLocaleDateString("tr-TR")}
                          onClick={() => navigate(`/gelişme/${post.id}`)}
                        />
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="hidden md:block md:col-span-3 pt-4">
              {rightPanel === "about" && (
                <div
                  className={`
                    special_hover_nav
                    special_information_card
                    rounded-3xl
                    p-8
                    overflow-y-auto
                    max-h-[calc(100vh-113px)]
                    ${isClosing ? "animate-panel-out" : "animate-panel-in"}
                  `}
                >
                  <h1 className="text-3xl md:text-5xl font-extrabold mb-6 special_text_main_hover">
                    HAKKIMIZDA
                  </h1>
                  <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl mb-6">
                    <p className="text-base leading-relaxed special_text_body_hover">
                      CHECK-TÜRK, bilimsel kaynaklar, akademik yayınlar ve güvenilir
                      fact-checking platformlarını kullanarak haber doğrulama yapan
                      akıllı bir analiz sistemidir. Amacımız bilgi kirliliğini azaltmak
                      ve kullanıcıya şeffaf, güvenilir sonuçlar sunmaktır.
                    </p>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 special_text_main_hover">
                    EKİBİMİZ
                  </h2>

                  <div className="grid grid-cols-1 gap-6 ">

                    {loadingBlogPostsTeamMember && (
                      <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl p-6">
                        <h3 className="text-xl font-semibold special_text_secondary_hover mb-2">
                          Yükleniyor...
                        </h3>
                        <p className="special_text_body_hover">
                          Ekip bilgileri getiriliyor.
                        </p>
                      </div>
                    )}

                    {!loadingBlogPostsTeamMember && teamMembers.length === 0 && (
                      <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl p-6">
                        <h3 className="text-xl font-semibold special_text_secondary_hover mb-2">
                          Bilgi Bulunamadı
                        </h3>
                        <p className="special_text_body_hover">
                          Şu anda ekip bilgisi bulunmamaktadır.
                        </p>
                      </div>
                    )}

                    {!loadingBlogPostsTeamMember &&
                      teamMembers.map((m, i) => (
                        <TeamMemberCard key={i} {...m} variant="desktop" />
                      ))}
                  </div>

                  <button
                    onClick={() => {
                      setIsClosing(true);
                      setTimeout(() => setRightPanel(null), 400);
                    }}
                    className="
                      w-full 
                      py-3
                      mt-6
                      rounded-full 
                      font-semibold 
                      bg-white/20 
                      hover:bg-white/30 
                      backdrop-blur-md
                      special_hover_card_button
                      transition-all
                    "
                  >
                    Kapat
                  </button>
                </div>
              )}
            </div>

            <div className="md:hidden col-span-1 mt-7 mb-6 ">
              <div
                className={`
                  special_hover_nav
                  special_information_card
                  rounded-3xl
                  p-8
                  overflow-y-auto
                  max-h-[calc(100vh-133px)]
                  ${isClosing ? "animate-panel-out" : "animate-panel-in"}
                `}
              >
                <h1 className="text-3xl md:text-5xl font-extrabold mb-6 special_text_main_hover">
                  HAKKIMIZDA
                </h1>
                <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl mb-6">
                  <p className="text-base leading-relaxed special_text_body_hover">
                    CHECK-TÜRK, bilimsel kaynaklar, akademik yayınlar ve güvenilir
                    fact-checking platformlarını kullanarak haber doğrulama yapan
                    akıllı bir analiz sistemidir. Amacımız bilgi kirliliğini azaltmak
                    ve kullanıcıya şeffaf, güvenilir sonuçlar sunmaktır.
                  </p>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4 special_text_main_hover">
                  EKİBİMİZ
                </h2>

                <div className="grid grid-cols-1 gap-6 mb-8">

                  {loadingBlogPostsTeamMember && (
                    <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl p-6">
                      <h3 className="text-xl font-semibold special_text_secondary_hover mb-2">
                        Yükleniyor...
                      </h3>
                      <p className="special_text_body_hover">
                        Ekip bilgileri getiriliyor.
                      </p>
                    </div>
                  )}

                  {!loadingBlogPostsTeamMember && teamMembers.length === 0 && (
                    <div className="special_information_card special_hover_nav card_hover_effect rounded-3xl p-6">
                      <h3 className="text-xl font-semibold special_text_secondary_hover mb-2">
                        Bilgi Bulunamadı
                      </h3>
                      <p className="special_text_body_hover">
                        Şu anda ekip bilgisi bulunmamaktadır.
                      </p>
                    </div>
                  )}

                  {!loadingBlogPostsTeamMember &&
                    teamMembers.map((m, i) => (
                      <TeamMemberCard key={i} {...m} variant="desktop" />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}