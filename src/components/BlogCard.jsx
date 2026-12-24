import { Link } from "react-router-dom";
import { readingTime, formatDate } from "../../shared/blog.js";
import Icon from "./Icon";

// Generated cover so posts look consistent without needing images.
export function BlogCover({ post, large = false }) {
  return (
    <div className={`blog-cover cover-${post.category.toLowerCase().replace(/\s+/g, "-")}${large ? " large" : ""}`}>
      <Icon name={post.icon} size={large ? 64 : 44} strokeWidth={1.4} />
    </div>
  );
}

function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${post.slug}`} className="blog-card-link" aria-label={post.title}>
        <BlogCover post={post} />
      </Link>
      <div className="blog-card-body">
        <div className="blog-meta">
          <span className="blog-tag">{post.category}</span>
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{readingTime(post)} min read</span>
        </div>
        <h3>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="link-arrow">
          Read article <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;
