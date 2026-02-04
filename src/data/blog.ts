/**
 * 博客文章数据 - 用于 SEO 与内容展示
 * 新增文章：在本文件中复制下方「单篇文章模板」，填写后追加到 blogPosts 数组末尾即可。
 */

export interface BlogPost {
  /** URL 用唯一标识，建议英文+连字符，如 my-first-post */
  slug: string;
  /** 文章标题（会用于 title、og:title） */
  title: string;
  /** 简短描述（会用于 meta description、og:description） */
  description: string;
  /** SEO 关键词，逗号分隔，如 "NowBuild, AI Agent, 一人公司" */
  keywords: string;
  /** 发布日期，ISO 格式，如 "2025-02-01" */
  date: string;
  /** 作者名，可选 */
  author?: string;
  /** 分享图 URL，可选，不填则用站内默认图 */
  ogImage?: string;
  /** 正文：支持 Markdown，直接粘贴即可 */
  content: string;
}

/** 单篇文章模板（复制整段到 blogPosts 里并改内容）
{
  slug: "example-post",
  title: "示例文章标题",
  description: "这里写一两句摘要，会出现在搜索结果和分享预览里。",
  keywords: "关键词1, 关键词2, 关键词3",
  date: "2025-02-01",
  author: "可选作者名",
  ogImage: "/blog/og-example.jpg",  // 可选
  content: `
这里写正文，支持 **Markdown**。

- 列表
- 列表

\`\`\`js
// 代码块
const x = 1;
\`\`\`
`,
},
*/

export const blogPosts: BlogPost[] = [
  // 示例占位文章，可删除或改成你的第一篇
  {
    slug: "welcome-to-nowbuild-blog",
    title: "欢迎来到 NowBuild 博客",
    description: "这里将分享 AI 自动化、一人公司与 NowBuild 产品相关的内容与见解。",
    keywords: "NowBuild, 博客, AI Agent, 一人公司, 自动化",
    date: "2025-02-01",
    author: "NowBuild",
    content: `
欢迎来到 **NowBuild** 博客。

本博客用于发布产品动态、使用技巧与行业思考，便于搜索引擎收录与传播。

你可以：
1. 在 \`src/data/blog.ts\` 中按模板新增文章
2. 每篇文章可自定义 **title / description / keywords** 用于 SEO
3. 正文支持 Markdown，直接粘贴即可

后续只需在该文件中追加新对象到 \`blogPosts\` 数组，新文章会自动出现在博客列表与详情页。
`,
  },
];

/** 按 slug 获取单篇文章 */
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** 获取全部文章（按日期倒序） */
export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => (b.date > a.date ? 1 : -1));
}
