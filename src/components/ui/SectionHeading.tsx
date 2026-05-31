import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  index?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({ eyebrow, title, index, align = "left", className }: Props) {
  return (
    <Reveal>
      <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
        {eyebrow && (
          <div className="flex items-center gap-3">
            {index && <span className="font-mono text-xs text-muted">{index}</span>}
            {index && <span className="h-px w-8 bg-line" />}
            <span className="eyebrow">{eyebrow}</span>
          </div>
        )}
        <h2 className="display-2 max-w-3xl text-balance">{title}</h2>
      </div>
    </Reveal>
  );
}
