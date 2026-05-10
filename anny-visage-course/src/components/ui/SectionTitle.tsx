export const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-8 max-w-3xl">
    <h2 className="text-3xl font-semibold text-deepBrown md:text-4xl">{title}</h2>
    {subtitle ? <p className="mt-3 text-lg text-deepBrown/80">{subtitle}</p> : null}
  </div>
);
