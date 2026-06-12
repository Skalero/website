import { useEffect, useState, type ReactNode } from "react";
import { PopupModal } from "react-calendly";

interface CalendlyButtonProps {
  url: string;
  className?: string;
  children: ReactNode;
  as?: "button" | "a";
}

export default function CalendlyButton({
  url,
  className,
  children,
  as = "button",
}: CalendlyButtonProps) {
  const [open, setOpen] = useState(false);
  const [rootEl, setRootEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRootEl(document.body);
  }, []);

  const Tag = as as "button";
  return (
    <>
      <Tag
        type={as === "button" ? "button" : undefined}
        onClick={() => setOpen(true)}
        className={className}
      >
        {children}
      </Tag>
      {rootEl && (
        <PopupModal
          url={url}
          open={open}
          onModalClose={() => setOpen(false)}
          rootElement={rootEl}
        />
      )}
    </>
  );
}
