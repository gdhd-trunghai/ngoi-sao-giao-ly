export function findPreviewFeedback(
  feedback: Readonly<Record<string, string>>,
  preview: string | undefined,
): string | undefined {
  return preview !== undefined && Object.hasOwn(feedback, preview) ? feedback[preview] : undefined;
}
