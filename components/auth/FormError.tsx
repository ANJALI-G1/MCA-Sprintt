export function FormError({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="rounded-xl border border-error/20 bg-error/5 px-4 py-3 text-sm text-error"
    >
      {message}
    </div>
  );
}
