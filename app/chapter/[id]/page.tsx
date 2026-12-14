import ChapterView from "@/components/ChapterView";
import { chapters } from "@/data/chapters";

export const dynamicParams = false;
export const generateStaticParams = () => chapters.map((c) => ({ id: c.id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ChapterView id={id} />;
}
