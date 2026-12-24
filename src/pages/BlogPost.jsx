import { Link, useParams } from "react-router-dom";
import { posts, sortedPosts, readingTime, formatDate } from "../../shared/blog.js";
import { company } from "../../shared/content.js";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import BlogCard from "../components/BlogCard";
import { CtaBand } from "../components/Sections";
import NotFound from "./NotFound";

// Renders the simple block format used in shared/blog.js
function Block({ block: [type, content] }) {
  switch (type) {
    case "h2":
      return <h2>{content}</h2>;
    case "h3":
      return <h3>{content}</h3>;
    case "ul":
      return <ul>{content.map((li) => <li key={li}>{li}</li>)}</ul>;
    case "ol":
      return <ol>{content.map((li) => <li key={li}>{li}</li>)}</ol>;
    case "callout":
      return (
        <aside className="callout">
          <Icon name="zap" size={20} />
          <p>{content}</p>
        </aside>
      );
    default:
      return <p>{content}</p>;
  }
}

function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  useDocumentTitle(post ? post.title : "Article not found");

  if (!post) return <NotFound />;

  const related = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="page-hero article-hero">
        <div className="container article-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={14} />
            <Link to="/blog">Blog</Link>
            <Icon name="chevronRight" size={14} />
            <span>{post.category}</span>
          </nav>
          <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="blog-tag on-dark">
            {post.category}
          </Link>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>
              <Icon name="calendar" size={15} /> {formatDate(post.date)}
            </span>
            <span>
              <Icon name="clock" size={15} /> {readingTime(post)} min read
            </span>
            <span>
              <Icon name="users" size={15} /> {company.name}
            </span>
          </div>
        </div>
      </section>

      <section className="section article-section">
        <div className="container article-layout">
          <article className="article-body">
            <p className="article-lead">{post.excerpt}</p>
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            <div className="article-cta">
              <div>
                <strong>Need help with this?</strong>
                <span>Talk to us about your project. The first consultation is free.</span>
              </div>
              <Link to="/contact" className="btn btn-primary">
                Get in touch <Icon name="arrowRight" size={16} />
              </Link>
            </div>

            <Link to="/blog" className="link-arrow back-link">
              <Icon name="arrowRight" size={16} className="flip" /> Back to all articles
            </Link>
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <h2 className="related-title">More articles</h2>
            <div className="blog-grid">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}

export default BlogPost;
