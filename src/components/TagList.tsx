type TagListProps = {
  tags: string[];
};

export function TagList({ tags }: TagListProps) {
  if (!tags.length) return null;

  return (
    <ul className="tag-list" aria-label="Tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
