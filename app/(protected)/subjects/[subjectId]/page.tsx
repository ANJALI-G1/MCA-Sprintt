import { ChaptersView } from "@/components/chapters/ChaptersView";

interface SubjectChaptersPageProps {
  params: Promise<{ subjectId: string }>;
}

export default async function SubjectChaptersPage({ params }: SubjectChaptersPageProps) {
  const { subjectId } = await params;
  return <ChaptersView subjectId={subjectId} />;
}
