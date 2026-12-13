import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

export function FoundersSection() {
  const validFounders = siteConfig.founders.filter(
    (f) => f.name.trim() && f.role.trim() && f.bio.trim()
  );

  if (validFounders.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Eyebrow>Founders</Eyebrow>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
          Who reviews your report
        </h2>
        <p className="mt-2 text-sm text-ink-secondary">
          Direct founder oversight on every engagement.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
        {validFounders.map((founder) => (
          <div
            key={founder.name}
            className="flex gap-4 rounded-[6px] border border-hairline bg-elevated p-5"
          >
            {siteConfig.features.showTeamPhotos && founder.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={founder.photoUrl}
                alt={founder.name}
                className="h-14 w-14 shrink-0 rounded-[4px] border border-hairline object-cover"
              />
            ) : null}
            <div>
              <h3 className="font-serif text-lg font-medium text-ink">
                {founder.name}
              </h3>
              <p className="font-mono text-xs text-accent">{founder.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {founder.bio}
              </p>
              {founder.linkedinUrl && (
                <a
                  href={founder.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-2 inline-block font-mono text-xs text-ink"
                >
                  LinkedIn →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
