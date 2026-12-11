
export default function SettingsSection({
  title,
  description,
  icon: Icon,
  children,
}) {
  return (
    <section className="rounded-2xl border
    border-border bg-surface p-6 md:p-8
    space-y-6">

      <div className="flex items-start gap-4">

        <div className="w-12 h-12 shrink-0
        rounded-xl bg-primary/10 text-primary
        flex items-center justify-center">

          <Icon size={24} />

        </div>

        <div>

          <h2 className="text-xl
          font-heading font-bold">

            {title}

          </h2>

          <p className="mt-2 text-sm text-muted">

            {description}

          </p>

        </div>

      </div>

      <div className="border-t border-border" />

      {children}

    </section>
  );
}
