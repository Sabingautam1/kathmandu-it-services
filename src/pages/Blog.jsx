import { useSearchParams } from "react-router-dom";
import { sortedPosts, blogCategories } from "../../shared/blog.js";
import useDocumentTitle from "../hooks/useDocumentTitle";
import BlogCard from "../components/BlogCard";
import { PageHero, CtaBand } from "../components/Sections";

function Blog() {
  useDocumentTitle("Blog");
  const [params, setParams] = useSearchParams();
  const active = params.get("category") || "All";

  const filtered =
    active === "All" ? sortedPosts : sortedPosts.filter((p) => p.category === active);

  const choose = (cat) => setParams(cat === "All" ? {} : { category: cat }, { replace: true });

  return (
    <>
      <PageHero
        crumb="Blog"
        label="Insights"
        title="Blog & insights"
        text="Practical advice on web applications, databases and running your business on better software."
      />

      <section className="section">
        <div className="container">
          <div className="blog-filters" role="tablist" aria-label="Filter by category">
            {["All", ...blogCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                className={`filter-chip${active === cat ? " active" : ""}`}
                onClick={() => choose(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <div className="blog-grid">
              {filtered.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="empty-state">No articles in this category yet. Check back soon.</p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export default Blog;
