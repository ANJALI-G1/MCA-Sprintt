import { QuizResultView } from "@/components/quizResult/QuizResultView";

interface QuizResultPageProps {
  params: Promise<{ subjectId: string; chapterId: string; quizId: string; attemptId: string }>;
}

export default async function QuizResultPage({ params }: QuizResultPageProps) {
  const { subjectId, chapterId, quizId, attemptId } = await params;
  return (
    <QuizResultView subjectId={subjectId} chapterId={chapterId} quizId={quizId} attemptId={attemptId} />
  );
}
