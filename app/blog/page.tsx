import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/constants/blog-posts";
import { generatePageMetadata } from "@/lib/utils/metadata";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateBreadcrumbSchema } from "@/lib/schema/jsonld";
import { SITE_URL } from "@/lib/constants/site";
import { BookOpen, Clock, ArrowRight, User, Calendar, Sparkles } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "ClearKaro Blog | Exam Prep, Coding Roadmaps & Learning Strategies",
  description: "Free study guides, exam preparation roadmaps for CBSE & ICSE, JEE Maths strategies, Python & MERN stack coding guides from ClearKaro educators.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
  ]);

  const featuredPost = blogPosts[0];
  const regularPosts = blogPosts.slice(1);

  return (
    <>
      <SchemaMarkup schema={breadcrumbSchema} />
      <main className="min-h-screen pt-24 pb-20">
        {/* HEADER */}
        <section className="container mx-auto px-4 md:px-6 pt-12 lg:pt-16 pb-12 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-border bg-ink-card text-gold text-sm font-bold tracking-widest uppercase mb-6">
            <BookOpen size={16} /> Knowledge Base & Study Guides
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
            ClearKaro Learning Hub
          </h1>
          <p className="text-lg md:text-xl text-muted-text max-w-2xl mx-auto">
            Proven strategies for board exam success, programming roadmaps, and data-backed insights on 1-on-1 personalized education.
          </p>
        </section>

        {/* FEATURED POST */}
        {featuredPost && (
          <section className="container mx-auto px-4 md:px-6 max-w-6xl mb-16">
            <div className="bg-ink-card border-2 border-gold/30 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 px-6 py-2 bg-gold text-ink font-mono font-bold text-xs uppercase tracking-widest rounded-bl-2xl">
                Featured Article
              </div>
              <div className="max-w-3xl">
                <span className="inline-block text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-md border border-gold/20 mb-4">
                  {featuredPost.category}
                </span>
                <h2 className="text-2xl md:text-4xl font-display font-bold text-primary mb-4 hover:text-gold transition-colors">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="text-muted-text text-base md:text-lg mb-6 leading-relaxed">
                  {featuredPost.summary}
                </p>
                <div className="flex flex-wrap items-center gap-6 text-sm text-muted-text font-mono mb-8">
                  <span className="flex items-center gap-2 text-primary">
                    <User size={16} className="text-gold" /> {featuredPost.author.name}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar size={16} /> {featuredPost.publishedAt}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={16} /> {featuredPost.readTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-ink font-bold px-6 py-3.5 rounded-xl transition-colors text-base"
                >
                  Read Full Article <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* POSTS GRID */}
        <section className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-2xl font-display font-bold text-primary mb-8 flex items-center gap-3">
            <Sparkles className="text-gold" size={24} /> Recent Articles
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {regularPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-ink-card p-8 rounded-2xl border border-brand-border hover:border-gold/40 transition-all shadow-lg flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-md border border-gold/20">
                      {post.category}
                    </span>
                    <span className="text-xs font-mono text-muted-text flex items-center gap-1">
                      <Clock size={14} /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-primary group-hover:text-gold transition-colors mb-3 leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-muted-text text-sm mb-6 line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-text">
                    By {post.author.name}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-gold text-sm font-bold flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
                  >
                    Read <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
