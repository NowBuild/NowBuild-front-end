import { useEffect } from "react";

/** 设置页面 SEO：title、description、keywords（用于博客等需要动态 TDK 的页面） */
export function useSeoMeta({
  title,
  description,
  keywords,
  ogImage,
}: {
  title: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
}) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    if (description) {
      setMeta("description", description);
      setMeta("og:description", description, true);
      setMeta("twitter:description", description, true);
    }
    if (keywords) setMeta("keywords", keywords);
    setMeta("og:title", title, true);
    setMeta("twitter:title", title, true);
    if (ogImage) {
      const fullOgImage = ogImage.startsWith("http") ? ogImage : `${window.location.origin}${ogImage}`;
      setMeta("og:image", fullOgImage, true);
      setMeta("twitter:image", fullOgImage, true);
    }

    return () => {
      document.title = prevTitle;
    };
  }, [title, description, keywords, ogImage]);
}
