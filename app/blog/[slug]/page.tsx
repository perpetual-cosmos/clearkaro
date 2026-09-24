import { getBlogPost, blogPosts } from "@/lib/constants/blog-posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateBlogPostingSchema, generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import BookDemoModal from "@/components/shared/BookDemoModal";
import { SITE_URL } from "@/lib/constants/site";
import { Clock, Calendar, User, ArrowLeft, ArrowRight, Sparkles, BookOpen } from "lucide-react";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = getBlogPost(params.slug);

  if (!post) return {};

  return generatePageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${params.slug}`,
  });
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
  ]);

  const blogPostingSchema = generateBlogPostingSchema({
    title: post.title,
    description: post.metaDescription,
    slug: post.slug,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    authorName: post.author.name,
  });

  const relatedPosts = post.relatedSlugs
    .map((slug) => getBlogPost(slug))
    .filter(Boolean);

  // Helper to format basic markdown to styled HTML elements
  const renderFormattedContent = (rawContent: string) => {
    const lines = rawContent.trim().split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();

      if (trimmed.startsWith("# ")) {
        return (
          <h1 key={idx} className="text-3xl md:text-5xl font-display font-bold text-primary my-8 leading-tight">
            {trimmed.replace("# ", "")}
          </h1>
        );
      }
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={idx} className="text-2xl md:text-3xl font-display font-bold text-primary mt-12 mb-6 pt-6 border-t border-brand-border">
            {trimmed.replace("## ", "")}
          </h2>
        );
      }
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={idx} className="text-xl md:text-2xl font-bold text-primary mt-8 mb-4">
            {trimmed.replace("### ", "")}
          </h3>
        );
      }
      if (trimmed.startsWith("- ")) {
        return (
          <li key={idx} className="ml-6 list-disc text-muted-text my-2 leading-relaxed text-lg">
            {parseInlineLinks(trimmed.replace("- ", ""))}
          </li>
        );
      }
      if (trimmed.startsWith("> ")) {
        return (
          <blockquote key={idx} className="my-8 p-6 bg-gold/10 border-l-4 border-gold rounded-r-2xl text-primary font-medium text-lg leading-relaxed shadow-lg">
            {parseInlineLinks(trimmed.replace("> ", ""))}
          </blockquote>
        );
      }
      if (trimmed.startsWith("```")) {
        return null; // Skip code block delimiters in simple renderer
      }
      if (trimmed.startsWith("---")) {
        return <hr key={idx} className="my-10 border-brand-border" />;
      }
      if (trimmed === "") {
        return <div key={idx} className="h-4" />;
      }

      return (
        <p key={idx} className="text-muted-text text-lg my-4 leading-relaxed font-sans">
          {parseInlineLinks(trimmed)}
        </p>
      );
    });
  };

  // Inline markdown link parser helper: [Text](/url)
  const parseInlineLinks = (text: string) => {
    const parts = [];
    const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      const linkText = match[1];
      const linkUrl = match[2];
      parts.push(
        <Link
          key={match.index}
          href={linkUrl}
          className="text-gold font-bold underline hover:text-gold-light transition-colors"
        >
          {linkText}
        </Link>
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema} />
      <SchemaMarkup schema={blogPostingSchema} />

      <main className="min-h-screen pt-24 pb-20">
        {/* TOP NAV BAR */}
        <div className="container mx-auto px-4 md:px-6 max-w-4xl pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-muted-text hover:text-gold font-mono text-sm transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to all articles
          </Link>

          {/* ARTICLE HEADER */}
          <header className="mb-12">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-3 py-1.5 rounded-md border border-gold/20 mb-6">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-text font-mono pb-8 border-b border-brand-border">
              <span className="flex items-center gap-2 text-primary font-bold">
                <User size={16} className="text-gold" /> {post.author.name} ({post.author.role})
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} /> Published {post.publishedAt}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} /> {post.readTime}
              </span>
            </div>
          </header>

          {/* ARTICLE CONTENT BODY */}
          <article className="prose prose-invert max-w-none">
            {renderFormattedContent(post.content)}
          </article>

          {/* IN-ARTICLE CTA BANNER */}
          <div className="my-16 p-8 md:p-12 bg-ink-card border-2 border-gold/40 rounded-3xl text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
            <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-4">
              Need Personal Guidance in {post.category}?
            </h3>
            <p className="text-muted-text text-base md:text-lg mb-8 max-w-xl mx-auto">
              ClearKaro offers dedicated 1-on-1 live online tutoring with expert mentors. Ask doubts freely and master concepts at your pace.
            </p>
            <div className="flex justify-center">
              <BookDemoModal>
                <button className="bg-gold hover:bg-gold-light text-ink font-bold h-14 px-8 rounded-xl transition-colors text-lg shadow-lg">
                  Book Free 1-on-1 Demo Class
                </button>
              </BookDemoModal>
            </div>
          </div>

          {/* RELATED ARTICLES */}
          {relatedPosts.length > 0 && (
            <section className="pt-12 border-t border-brand-border">
              <h3 className="text-2xl font-display font-bold text-primary mb-8 flex items-center gap-3">
                <Sparkles size={22} className="text-gold" /> Recommended Articles
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedPosts.map(
                  (rel) =>
                    rel && (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="group bg-ink-card p-6 rounded-2xl border border-brand-border hover:border-gold/50 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-0.5 rounded border border-gold/20 mb-3 inline-block">
                            {rel.category}
                          </span>
                          <h4 className="text-lg font-bold text-primary group-hover:text-gold transition-colors mb-2 leading-snug">
                            {rel.title}
                          </h4>
                        </div>
                        <span className="text-xs text-gold font-bold flex items-center gap-1 mt-4">
                          Read Story <ArrowRight size={14} />
                        </span>
                      </Link>
                    )
                )}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
