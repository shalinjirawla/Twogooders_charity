import HomePage from "./home-preview/page";
import PreviewShell from "./_preview-shared/PreviewShell";

export const metadata = {
  title: "Home",
  description:
    "Thoughtful gifts that help support charitable causes in local and global communities.",
};

export default function Home() {
  return (
    <PreviewShell>
      <HomePage />
    </PreviewShell>
  );
}
