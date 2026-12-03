import React, { useState, useEffect } from "react";
import { BlogPost } from "../types";
import { useLanguage } from "../LanguageContext";

const DEFAULT_FALLBACK_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "Pourquoi React Native est le choix idéal pour lancer un MVP en 2026",
    excerpt: "Comment optimiser le cycle de développement mobile de votre startup grâce à un code source unique, tout en conservant une expérience utilisateur 100% native.",
    content: `Le lancement d'un produit Minimum Viable (MVP) est une étape cruciale pour toute startup ou nouveau projet de développement. En tant que développeur Full Stack, j'ai vu à quel point le choix de la technologie influence la réussite de cette étape.

### Qu'est-ce qui rend React Native incontournable ?

1. **Un seul code source pour deux plateformes**
L'écriture d'une application distincte pour iOS (Swift) et Android (Kotlin/Java) double le coût et le temps de développement. React Native permet de partager jusqu'à 90% du code source.

2. **Performance quasi-native avec l'Architecture Moderne**
Grâce au nouveau moteur JSI (JavaScript Interface) et à Fabric, React Native communique directement avec les modules natifs sans passer par l'ancien pont asynchrone, offrant d'excellentes performances graphiques à 60 FPS.

3. **Écosystème de composants robustes (Expo)**
L'ensemble de frameworks 'Expo' accélère l'accès au matériel (caméra, géolocalisation, notifications push, capteurs) avec une stabilité impressionnante.

Choisir le bon framework dépend bien sûr de vos besoins spécifiques, mais pour 95% des applications d'affaires et de commerce, React Native offre le rapport vitesse/qualité le plus élevé du marché.`,
    date: "2026-05-18",
    readTime: "4 min",
    category: "Mobile",
    likes: 12,
    comments: [
      { author: "Stéphane", text: "Super article ! Entièrement d'accord sur le rôle d'Expo dans la rapidité de prototypage.", date: "2026-05-19" }
    ]
  },
  {
    id: "post-2",
    title: "Comprendre TypeScript : Le guide ultime vers le typage strict et sécurisé",
    excerpt: "Pourquoi le passage de JavaScript à TypeScript est indispensable pour la pérennité de vos architectures backend Node.js et vos projets React.",
    content: `Beaucoup de développeurs voient TypeScript comme une contrainte supplémentaire à cause du temps investi à déclarer des types et des interfaces. Pourtant, c'est l'investissement le plus rentable pour une application de production robuste.

### Les avantages immédiats pour les applications Fullstack :

* **Zéro bug de type 'undefined is not a function' au runtime**
* **Autocomplétion intelligente et puissante** dans l'éditeur
* **Refactoring serein** des bases de code complexes sans avoir peur de tout casser
* **Documentation vivante** intégrée directement au code source

Si vous écrivez du Node/Express sur le backend, associer TypeScript rend vos routes ultra-sûres en validant les payloads JSON d'entrée en amont. C'est l'assurance d'un code robuste que les équipes adorent maintenir !`,
    date: "2026-04-30",
    readTime: "6 min",
    category: "TypeScript",
    likes: 8,
    comments: []
  },
  {
    id: "post-3",
    title: "Optimiser les requêtes PostgreSQL avec Node.js et Express",
    excerpt: "Découvrez des astuces simples de pooling de connexions et d'indexation pour multiplier par 10 les performances de vos APIs REST.",
    content: `La lenteur d'une API est rarement due aux performances intrinsèques de Node.js. Dans 80% des cas, le goulot d'étranglement réside dans la base de données ou dans la manière dont elle est sollicitée.

### 3 règles d'or pour vos bases PostgreSQL :

1. **Utiliser un Connection Pool**
Ne recréez pas une connexion pour chaque requête HTTP. Utilisez le module \`pg\` avec l'objet \`Pool\` pour réutiliser les sessions ouvertes.
2. **Indexer intelligemment vos clés étrangères**
Si vous faites des jointures fréquentes ou des filtres sur des colonnes spécifiques, ajoutez des index circulaires.
3. **Éviter le piège du SELECT * **
Ne demandez que les colonnes dont l'interface a besoin. Vous économiserez de la bande passante et de la mémoire vive sur le serveur.

En appliquant ces trois méthodes sur l'un de mes projets d'école, la vitesse de réponse de notre affichage de catalogue de produits est passée de 320ms à seulement 28ms !`,
    date: "2026-03-12",
    readTime: "5 min",
    category: "Backend",
    likes: 15,
    comments: [
      { author: "Marie", text: "L'explication sur le Connection Pool est très claire. Merci Pierre !", date: "2026-03-15" }
    ]
  }
];

export default function Blog() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isFr = t("language") === "FR";

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/blog");
      if (!res.ok) {
        throw new Error("Erreur de récupération des articles");
      }
      const data = await res.json();
      setPosts(data);
    } catch (err: any) {
      console.error("Fetch blog failed, using fallback static articles:", err);
      setPosts(DEFAULT_FALLBACK_POSTS);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="blog" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 mb-14">
          <h2 className="pv-lime-highlight text-[clamp(1.1rem,3.6vw,2rem)] xl:text-[2.1rem] px-3 sm:px-4 tracking-tight self-start whitespace-nowrap shrink-0">
            {t("blog.title")}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-xl leading-relaxed">
            {t("blog.subtitle")}
          </p>
        </div>

        {/* Loading / Error Indicators */}
        {loading && (
          <div className="text-center py-16">
            <div className="animate-spin w-8 h-8 border-3 border-[#191a23] dark:border-[#b9ff66] border-t-transparent rounded-full mx-auto mb-4" />
            <p className="font-sans text-[#191a23]/70 dark:text-slate-300 text-sm">
              {isFr ? "Chargement des publications..." : "Loading papers & articles..."}
            </p>
          </div>
        )}

        {error && (
          <div className="pv-card text-center py-10 p-6 bg-[#f3f3f3] dark:bg-[#1c1e29] max-w-lg mx-auto">
            <p className="text-rose-600 dark:text-rose-400 font-semibold mb-3 text-sm">{error}</p>
            <button
              onClick={fetchPosts}
              className="bg-[#191a23] text-[#b9ff66] text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer"
            >
              {isFr ? "Réessayer" : "Retry"}
            </button>
          </div>
        )}

        {/* Blog Cards styled after Positivus Dark Case-Study Cards */}
        {!loading && !error && (
          <div>
            <div className="md:hidden flex items-center justify-center gap-2 text-[#191a23]/60 dark:text-slate-400 text-xs font-mono mb-4">
              <span>←</span>
              <span>{isFr ? "Glisser les articles" : "Swipe articles"}</span>
              <span>→</span>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-6 pb-4 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0">
              {posts.map((post) => (
                <div key={post.id} className="w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none flex">
                  <article className="w-full group pv-card bg-[#191a23] dark:bg-[#191a23] text-white flex flex-col justify-between p-7 sm:p-8">
                    <div>
                      {/* Clean Unboxed Category */}
                      <div className="text-xs font-mono font-bold text-[#b9ff66] mb-3">
                        {post.category}
                      </div>

                      {/* Title & Excerpt */}
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-3 leading-snug">
                        {post.title}
                      </h3>
                      <p className="font-sans text-sm text-white/80 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                </div>
              ))}

              {posts.length === 0 && (
                <div className="col-span-full text-center py-12 text-[#191a23]/60 dark:text-slate-400 text-sm">
                  {isFr
                    ? "Aucun article publié pour le moment. Soyez le premier à en rédiger un !"
                    : "No technical articles yet. Be the first to compose one!"}
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
