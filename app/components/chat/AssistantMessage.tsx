import { memo } from 'react';
import { Markdown } from './Markdown';

interface AssistantMessageProps {
  content: string;
}

export const AssistantMessage = memo(({ content }: AssistantMessageProps) => {
  return (
    <div className="overflow-hidden w-full">
      {/* `Markdown` sanitizes embedded HTML with rehype-sanitize */}
      <Markdown html>{content}</Markdown>
    </div>
  );
});
