import { LessonView } from "@/components/lessons/LessonView";

interface LessonPageProps {
  params: Promise<{ subjectId: string; chapterId: string; lessonId: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { subjectId, chapterId, lessonId } = await params;
  return <LessonView subjectId={subjectId} chapterId={chapterId} lessonId={lessonId} />;
}
