import { useEffect } from "react";
import { company } from "../../shared/content.js";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : company.name;
  }, [title]);
}
