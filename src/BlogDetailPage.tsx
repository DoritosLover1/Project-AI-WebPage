import "./App.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import type { Timestamp } from "firebase/firestore";


type BlogSection =
  | { type: "text"; content: string }
  | { type: "heading"; content: string }
  | { type: "image"; src: string; alt?: string }
  | { type: "code"; content: string };

type BlogPostDetail = {
  id: string;
  title: string;
  image?: string;
  createdAt: Timestamp;
  sections?: BlogSection[];
  github?: string;
};

export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [post, setPost] = useState<BlogPostDetail | null>(null);

  useEffect(() => {
    async function fetchPost() {
      if (!id) return;

      try {
        const snap = await getDoc(doc(db, "posts", id));

        if (!snap.exists()) {
          setPost(null);
          return;
        }

        const data = snap.data();

        setPost({
          id: snap.id,
          title: data.title,
          image: data.image,
          createdAt: data.createdAt,
          sections: data.sections || [],
          github: data.github,
        });
      } catch (err) {
        console.error(err);
      }
    }

    fetchPost();
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="special_information_card p-8 rounded-3xl text-center">
          <h2 className="text-2xl font-bold mb-4 special_text_secondary_hover">
            Blog yazısı bulunamadı
          </h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            <p className="special_text_secondary_hover font-semibold">
              Ana Sayfaya Dön
            </p>
          </button>
        </div>
      </div>
    );
  }

  const renderSection = (section: BlogSection, index: number) => {
    switch (section.type) {
      case "heading":
        return (
          <h2
            key={index}
            className="text-2xl md:text-3xl font-bold mt-8 mb-4 special_text_main_hover"
          >
            {section.content}
          </h2>
        );

      case "text":
        return (
          <p
            key={index}
            className="text-base md:text-lg leading-relaxed mb-4 special_text_body_hover whitespace-pre-line"
          >
            {section.content}
          </p>
        );

      case "image":
        return (
          <link
            rel="preload" 
            fetchPriority="high"
            key={index}
            href={section.src}
            as="image"
            className="rounded-3xl my-6 w-full object-cover max-h-[500px]"
          />
        );

      case "code":
        return (
          <pre
            key={index}
            className="my-6 p-6 rounded-3xl bg-black/80 text-green-200 overflow-x-auto text-sm"
          >
            <code>{section.content}</code>
          </pre>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative pt-1 w-full h-full overflow-hidden flex flex-col">

      <div className="relative z-10 flex flex-col flex-1">
        <main className="flex-1 flex justify-center items-center px-3 pb-6">
        <div className="w-full max-w-4xl">

            <div className="special_hover_nav special_information_card rounded-3xl p-8">

            <h1 className="text-3xl md:text-5xl font-extrabold mb-2 special_text_main_hover">
                {post.title}
            </h1>

            <p className="mb-6 text-sm special_text_secondary_hover">
                {post.createdAt.toDate().toLocaleDateString("tr-TR")}
            </p>

            {post.image && (
                <img
                src={post.image}
                alt={post.title}
                className="rounded-3xl mb-8 w-full object-cover max-h-[500px]"
                />
            )}

            <div className="flex flex-col">
                {post.sections?.map(renderSection)}
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
                {post.github && (
                <a
                    href={post.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition"
                >
                    <p className="font-semibold special_text_secondary_hover">
                    Github Code
                    </p>
                </a>
                )}

                <button
                onClick={() => navigate("/")}
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition"
                >
                <p className="font-semibold special_text_main_hover">
                    Ana Sayfaya Dön
                </p>
                </button>
            </div>

            </div>

        </div>
        </main>
      </div>
    </div>
  );
}
