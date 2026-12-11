import type { IconType } from "react-icons";

type FloatingTechBadgeProps = {
  icon: IconType;
  label: string;
  placement:
    | "left-upper"
    | "top-left"
    | "top-right"
    | "left-lower"
    | "right-middle"
    | "bottom-right";
  technology: "html5" | "css3" | "javascript" | "react" | "typescript" | "github";
};

export function FloatingTechBadge({
  icon: Icon,
  label,
  placement,
  technology,
}: FloatingTechBadgeProps) {
  return (
    <span
      className={`floating-tech-badge floating-tech-badge--${placement}`}
      data-tech={technology}
      role="img"
      aria-label={`${label} technology icon`}
    >
      <Icon aria-hidden="true" />
      <span className="floating-tech-badge-label" aria-hidden="true">
        {label}
      </span>
    </span>
  );
}
