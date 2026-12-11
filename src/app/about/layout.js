import PreviewShell from "../_preview-shared/PreviewShell";

export const metadata = {
  title: "About us",
  description: "The story, mission and people behind Two Gooders.",
};

export default function AboutPreviewLayout({ children }) {
  return <PreviewShell>{children}</PreviewShell>;
}
