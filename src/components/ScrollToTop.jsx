import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps scroll position between pages by default;
// reset to the top whenever the route changes.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
