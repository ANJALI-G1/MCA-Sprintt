import { ChapterDetailView } from "@/components/chapterDetail/ChapterDetailView";

interface ChapterDetailPageProps {
  params: Promise<{ subjectId: string; chapterId: string }>;
}

export default async function ChapterDetailPage({ params }: ChapterDetailPageProps) {
  const { subjectId, chapterId } = await params;
  return <ChapterDetailView subjectId={subjectId} chapterId={chapterId} />;
}
