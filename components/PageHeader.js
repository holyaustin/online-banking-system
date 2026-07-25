export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="mt-2 max-w-2xl text-sm text-slate-500">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </div>
  );
}
