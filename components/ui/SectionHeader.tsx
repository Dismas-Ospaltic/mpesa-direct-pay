
type Props = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export default function SectionHeader({
  title,
  description,
  action,
}: Props) {
  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <div>
        <h2 className="text-lg font-bold tracking-tight">
          {title}
        </h2>

        {description && (
          <p className="text-xs text-muted mt-1">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}
