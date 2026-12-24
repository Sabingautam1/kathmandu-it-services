import {
  siReact, siNextdotjs, siTypescript, siNodedotjs, siExpress, siPostgresql,
  siMysql, siMongodb, siRedis, siDocker, siNginx, siGit, siFlutter, siGoogleanalytics,
} from "simple-icons";
import { techStack } from "../../shared/content.js";

// Only the icons imported above are bundled (tree-shaken).
const icons = {
  siReact, siNextdotjs, siTypescript, siNodedotjs, siExpress, siPostgresql,
  siMysql, siMongodb, siRedis, siDocker, siNginx, siGit, siFlutter, siGoogleanalytics,
};

function TechLogos({ variant = "strip" }) {
  return (
    <ul className={`tech-logos tech-logos-${variant}`}>
      {techStack.map(({ name, icon }) => {
        const si = icons[icon];
        return (
          <li key={name} style={{ "--brand": si ? `#${si.hex}` : undefined }}>
            {si && (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d={si.path} />
              </svg>
            )}
            <span>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default TechLogos;
