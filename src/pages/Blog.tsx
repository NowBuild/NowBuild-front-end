import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { getAllPosts } from "@/data/blog";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { FileText, Calendar } from "lucide-react";
import { format } from "date-fns";
import { zhCN, enUS } from "date-fns/locale";

export default function Blog() {
  const { t, i18n } = useTranslation();
  const posts = getAllPosts();
  const dateLocale = i18n.language === "zh" ? zhCN : enUS;

  useSeoMeta({
    title: `${t("blog.page_title")} | NowBuild`,
    description: t("blog.page_description"),
    keywords: t("blog.page_keywords"),
  });

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 flex flex-col">
      <main className="flex-1">
        <section className="relative py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center mb-14"
            >
              <Badge variant="outline" className="mb-4 px-3 py-1 text-sm border-primary/30 bg-primary/5 text-primary uppercase tracking-widest">
                {t("blog.badge")}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold font-cinzel text-foreground mb-4">
                {t("blog.title")}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("blog.subtitle")}
              </p>
            </motion.div>

            <div className="space-y-6">
              {posts.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>{t("blog.no_posts")}</p>
                </div>
              ) : (
                posts.map((post, index) => (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Link href={`/blog/${post.slug}`}>
                      <span className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors cursor-pointer group">
                        <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                          {post.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {format(new Date(post.date), "PPP", { locale: dateLocale })}
                          </span>
                          {post.author && (
                            <span>{post.author}</span>
                          )}
                        </div>
                      </span>
                    </Link>
                  </motion.article>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
