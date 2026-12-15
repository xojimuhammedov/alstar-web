import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { Img } from '../components/ui';
import { galleryImage, projects, projectShots } from '../content/projects';
import type { ImageName } from '../config/images';
import { useI18n } from '../i18n';
import { Cta } from '../sections/Cta';

type Photo = { name: ImageName; alt: string };

/** Editorial Gallery: 01 — whole building (large, left), 02–03 — façade / ACP details (stacked, right). */
function Gallery({
  index,
  id,
  title,
  meta,
  photos,
  onOpen,
}: {
  index: number;
  id: string;
  title: string;
  meta?: string;
  photos: Photo[];
  onOpen: (p: Photo) => void;
}) {
  const { t } = useI18n();
  const [main, ...details] = photos;
  const photo = (p: Photo, i: number, sizes: string) => (
    <button
      type="button"
      key={i}
      className={`eg-photo ${i === 0 ? 'eg-main' : 'eg-detail'}`}
      onClick={() => onOpen(p)}
      aria-label={`${t.projects.page.open}: ${p.alt}`}
    >
      <Img name={p.name} alt={p.alt} sizes={sizes} />
      <span className="eg-num" aria-hidden="true">
        {String(i + 1).padStart(2, '0')}
      </span>
    </button>
  );
  return (
    <article className="eg" id={id} aria-labelledby={`${id}-title`}>
      <div className="eg-grid">
        {main && photo(main, 0, '(max-width: 900px) 100vw, 66vw')}
        {details.length > 0 && (
          <div className="eg-side">{details.slice(0, 2).map((p, i) => photo(p, i + 1, '(max-width: 900px) 50vw, 33vw'))}</div>
        )}
      </div>
      <div className="eg-caption">
        <span className="eg-index">{String(index).padStart(2, '0')}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        {meta && <p>{meta}</p>}
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const { t, locale } = useI18n();
  const p = t.projects.page;
  const [open, setOpen] = useState<Photo | null>(null);

  return (
    <>
      <PageHero kicker={p.kicker} title={p.title} intro={p.intro} crumbs={[{ label: t.projects.title }]}>
        <p className="page-count">{p.count.replace('{n}', String(projects.length))}</p>
      </PageHero>

      <section className="section eg-list" aria-label={p.title}>
        <div className="container">
          {projects.map((x, i) => {
            const name = x.title[locale];
            return (
              <Gallery
                key={x.slug}
                index={i + 1}
                id={x.slug}
                title={name}
                meta={x.finish[locale] ? `${p.finish}: ${x.finish[locale]}` : x.location || undefined}
                onOpen={setOpen}
                photos={Array.from({ length: x.photos ?? 3 }, (_, n) => ({
                  name: galleryImage(x.slug, n + 1),
                  alt: (n === 0 ? p.mainAlt : p.detailAlt).replace('{name}', name),
                }))}
              />
            );
          })}
        </div>
      </section>

      <section className="section shots" aria-labelledby="shots-title">
        <div className="container">
          <div className="shots-head">
            <p className="shots-kicker">{p.shotsKicker}</p>
            <h2 id="shots-title">{p.shotsTitle}</h2>
            <p className="shots-intro">{p.shotsIntro}</p>
          </div>
          <div className="shots-wall">
            {projectShots.map((s) => {
              const name = projects.find((x) => x.slug === s.project)?.title[locale] ?? '';
              const photo: Photo = { name: s.image, alt: p.shotAlt.replace('{name}', name) };
              return (
                <button
                  type="button"
                  key={s.image}
                  className={s.wide ? 'shot shot-wide' : 'shot'}
                  onClick={() => setOpen(photo)}
                  aria-label={`${p.open}: ${photo.alt}`}
                >
                  <Img
                    name={s.image}
                    alt={photo.alt}
                    sizes={s.wide ? '(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 50vw' : '(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw'}
                  />
                  <span className="shot-name" aria-hidden="true">
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="lightbox-overlay" />
          <Dialog.Content className="lightbox photo-lightbox" aria-describedby={undefined}>
            <Dialog.Title className="sr-only">{open?.alt}</Dialog.Title>
            <div className="lightbox-media">
              {open && <Img name={open.name} alt={open.alt} sizes="92vw" priority />}
            </div>
            <Dialog.Close className="cert-btn lightbox-close" aria-label={p.close}>
              <X size={18} strokeWidth={1.5} />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Cta />
    </>
  );
}
