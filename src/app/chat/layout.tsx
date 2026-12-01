import type { ReactNode } from "react";
import "./future-portal.css";

export default function ChatLayout({ children }: { children: ReactNode }) {
  return <div className="future-portal">{children}</div>;
}
