import { QuizView } from "@/components/quiz/QuizView";

interface QuizPageProps {
  params: Promise<{ subjectId: string; chapterId: string; quizId: string }>;
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { subjectId, chapterId, quizId } = await params;
  return <QuizView subjectId={subjectId} chapterId={chapterId} quizId={quizId} />;
}
