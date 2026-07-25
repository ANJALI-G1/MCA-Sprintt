import { TargetIcon } from "@/components/layout/icons";
import { AuthPromptModal } from "@/components/auth/AuthPromptModal";

interface GuestQuizPromptProps {
  redirectTo: string;
  onClose: () => void;
}

export function GuestQuizPrompt({ redirectTo, onClose }: GuestQuizPromptProps) {
  return (
    <AuthPromptModal
      icon={TargetIcon}
      title="🎉 Great job!"
      subtitle="You've finished this lesson. Ready to test your knowledge?"
      redirectTo={redirectTo}
      onClose={onClose}
    />
  );
}
