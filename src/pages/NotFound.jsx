import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";

function NotFound() {
  useDocumentTitle("Page not found");

  return (
    <section className="section not-found">
      <div className="container">
        <span className="not-found-code">404</span>
        <h1>Page not found</h1>
        <p className="lead">The page you're looking for doesn't exist or has been moved.</p>
        <div className="hero-actions center">
          <Link to="/" className="btn btn-primary">
            <Icon name="arrowRight" size={16} className="flip" /> Back to home
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
