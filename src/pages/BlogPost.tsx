import { Link, useRoute } from "wouter";
import { Footer } from "@/components/Footer";
import { getPostBySlug } from "@/data/blog";
import { useSeoMeta } from "@/hooks/useSeoMeta";
import ReactMarkdown from "react-markdown";
import { format } from "date-fns";
import { zhCN, enUS } from "date-fns/locale";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";
  const post = getPostBySlug(slug);
  const { i18n } = useTranslation();
  const dateLocale = i18n.language === "zh" ? zhCN : enUS;

  useSeoMeta({
    title: post ? `${post.title} | NowBuild 博客` : "文章不存在 | NowBuild",
    description: post?.description,
    keywords: post?.keywords,
    ogImage: post?.ogImage,
  });

  if (!post) {
    return (
      <div className="min-h-screen bg-background font-sans flex flex-col">
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-24">
          <h1 className="text-2xl font-bold text-foreground mb-4">文章未找到</h1>
          <p className="text-muted-foreground mb-6">该文章可能已被移除或链接有误。</p>
          <Link href="/blog">
            <span className="text-primary hover:underline cursor-pointer">返回博客列表</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 flex flex-col">
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link href="/blog">
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer mb-8">
                <ArrowLeft className="w-4 h-4" />
                返回博客
              </span>
            </Link>

            <header className="mb-10">
              <h1 className="text-3xl md:text-4xl font-bold font-cinzel text-foreground mb-4 leading-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(post.date), "PPP", { locale: dateLocale })}
                </span>
                {post.author && (
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                )}
              </div>
            </header>

            <div className="prose prose-invert prose-lg max-w-none text-foreground/90">
              <ReactMarkdown
                components={{
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {children}
                    </a>
                  ),
                }}
              >
                {post.content.trim()}
              </ReactMarkdown>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
