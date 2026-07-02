export function SectionTitle({
  eyebrow,
  title,
  copy
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mb-6">
      {eyebrow ? (
        <p className="text-xs font-extrabold uppercase tracking-[.25em] text-bagay-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 font-serif text-3xl font-semibold text-bagay-ink dark:text-white sm:text-4xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-bagay-ink/68 dark:text-white/65">
          {copy}
        </p>
      ) : null}
    </div>
  );
}
