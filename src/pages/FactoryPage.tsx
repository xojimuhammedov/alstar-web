import { Award, Boxes, CalendarClock, Factory, FlaskConical, Handshake, MapPin, Palette, SlidersHorizontal, Truck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Coil, CoilSide, FacadePreview } from '../components/factory/Coil';
import { ColourPicker } from '../components/factory/ColourPicker';
import { Configurator } from '../components/factory/Configurator';
import { AcpLayers, ApplicationArt, ArtDefs } from '../components/factory/Illustrations';
import { emptyOrder, OrderForm, orderFrom, type OrderValues } from '../components/factory/OrderForm';
import { paintText } from '../components/factory/spec';
import { PageHero } from '../components/PageHero';
import { Button, delay, Img, SectionHead } from '../components/ui';
import { site, telHref } from '../config/site';
import { applicationIds, categories, coatings, defaultConfig, lifeGallery, ral, type Coating, type Config, type Paint } from '../content/factory';
import { factoryText } from '../content/factoryText';
import { prefersReducedMotion } from '../hooks/useScrollFrame';
import { useI18n } from '../i18n';

const heroCycle = ['RAL 7016', 'RAL 3020', 'RAL 9006', 'RAL 5015', 'RAL 1021', 'RAL 9016'];
const silver = { hex: '#b9bec3' };
const dot = (p: Paint) => ({ background: p.image ? `url("${p.image}") center / cover` : (p.hex ?? '#8d9196') });

/** Icons of the "Why ALSTAR" items, in the order of the texts. */
const whyIcons = [Factory, SlidersHorizontal, CalendarClock, Boxes, Palette, FlaskConical, Truck, Handshake];

export function FactoryPage() {
  const { t, locale } = useI18n();
  const f = factoryText[locale];

  // One configuration for the whole page: the colour section, the configurator, the coils
  // and the order form all show the same choice.
  const [config, setConfig] = useState<Config>(defaultConfig);
  // Always the newest choice, so two quick clicks before a render do not undo each other.
  const latest = useRef(config);
  const [picked, setPicked] = useState(false);
  const [attached, setAttached] = useState(false);
  const [order, setOrder] = useState<OrderValues>(emptyOrder);
  const [cycle, setCycle] = useState(0);

  const fillOrder = (c: Config) => {
    setOrder((o) => ({ ...o, ...orderFrom(c, f) }));
    setAttached(true);
  };
  const update = (patch: Partial<Config>) => {
    latest.current = { ...latest.current, ...patch };
    setConfig(latest.current);
    return latest.current;
  };
  const configure = (patch: Partial<Config>) => {
    const next = update(patch);
    if (patch.paint) setPicked(true);
    fillOrder(next);
  };
  /** Colour section: only the colour is the visitor's choice, the rest are still defaults. */
  const pickColour = (patch: Partial<Config>) => {
    const next = update(patch);
    setPicked(true);
    if (attached) fillOrder(next);
    else setOrder((o) => ({ ...o, colour: paintText(next.paint, f) }));
  };
  const chooseCoating = (coating: Coating) => configure({ coating });

  // The hero coil cycles through a few colours until the visitor picks one.
  useEffect(() => {
    if (picked || prefersReducedMotion()) return;
    const id = window.setInterval(() => setCycle((i) => (i + 1) % heroCycle.length), 2600);
    return () => window.clearInterval(id);
  }, [picked]);

  const { paint } = config;
  const heroPaint = picked ? paint : ral(heroCycle[cycle]);
  const example = categories.find((c) => c.id === paint.cat)?.example;
  const categoryName = f.colours.categories[paint.cat];

  return (
    <div className="factory">
      <ArtDefs />
      <PageHero kicker={f.kicker} title={f.title} intro={f.intro} crumbs={[{ label: t.nav.factory }]}>
        <div className="factory-hero-actions">
          <Button variant="red" href="#order">
            {f.getQuote}
          </Button>
          <Button href="#configurator">{f.chooseProduct}</Button>
        </div>
        <div className="factory-hero-bg" aria-hidden="true">
          <Img name="why-facility" alt="" sizes="60vw" priority />
        </div>
        <div className="factory-coil">
          <Coil label={f.coil} paint={heroPaint} gloss={picked ? config.gloss : 40} animated />
          <span className="coil-tag">
            <i style={dot(heroPaint)} aria-hidden="true" />
            {heroPaint.code}
          </span>
        </div>
      </PageHero>

      <section className="section alt" aria-labelledby="factory-about">
        <div className="container factory-about">
          <div>
            <SectionHead index="01" title={f.about.title} titleId="factory-about" />
            {f.about.paragraphs.map((p) => (
              <p className="factory-copy" key={p}>
                {p}
              </p>
            ))}
          </div>
          <div className="media factory-photo reveal">
            <Img name="why-facility" alt={f.about.photoAlt} sizes="(max-width: 1100px) 100vw, 55vw" />
          </div>
          <dl className="factory-facts">
            {f.about.facts.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>{x.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="factory-product">
        <div className="container">
          <SectionHead index="02" title={f.product.title} titleId="factory-product" />
          <div className="product-about">
            <div>
              {f.product.paragraphs.map((p) => (
                <p className="factory-copy" key={p}>
                  {p}
                </p>
              ))}
              <h3 className="sub-title">{f.product.featuresTitle}</h3>
              <ul className="tick-list">
                {f.product.features.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="product-views">
              <figure className="view-main">
                <Coil label={f.coil} paint={silver} gloss={60} />
                <figcaption>{f.product.views.coil}</figcaption>
              </figure>
              <figure>
                <CoilSide label={f.product.sideAlt} caption={`${f.product.inner}: ${f.specs.rows[6][1]}`} />
                <figcaption>{f.product.views.side}</figcaption>
              </figure>
              <figure className="view-surface">
                <Img name="finish-sparkling" alt={f.product.surfaceAlt} sizes="(max-width: 760px) 50vw, 300px" />
                <figcaption>{f.product.views.surface}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="factory-acp">
        <div className="container acp-grid">
          <div>
            <SectionHead index="03" title={f.acp.title} titleId="factory-acp" />
            {f.acp.paragraphs.map((p) => (
              <p className="factory-copy" key={p}>
                {p}
              </p>
            ))}
          </div>
          <div className="acp-figure">
            <AcpLayers label={f.acp.layersAlt} />
            <ol className="acp-list">
              {f.acp.layers.map((l, i) => (
                <li key={i} className={l.note ? 'is-aluminium' : undefined}>
                  <span className="acp-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    {l.name}
                    {l.note && (
                      <small>
                        {l.note} · {f.acp.highlight}
                      </small>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="factory-applications">
        <div className="container">
          <SectionHead index="04" title={f.applications.title} titleId="factory-applications" intro={f.applications.intro} />
          <ul className="app-grid">
            {f.applications.items.map((x, i) => (
              <li className="app-card reveal" key={x.title} style={delay((i % 5) * 60)}>
                <ApplicationArt id={applicationIds[i]} label={x.title} />
                <div>
                  <span className="series-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section alt" aria-labelledby="factory-customers">
        <div className="container customers-grid">
          <div>
            <SectionHead index="05" title={f.customers.title} titleId="factory-customers" />
            <p className="factory-copy">{f.customers.text}</p>
            <Button variant="red" href="#order" className="factory-cta">
              {f.customers.cta}
            </Button>
          </div>
          <div>
            <h3 className="sub-title">{f.customers.listTitle}</h3>
            <ul className="customers-list">
              {f.customers.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="factory-coatings">
        <div className="container">
          <SectionHead index="06" title={f.coatings.title} titleId="factory-coatings" />
          <div className="coating-grid">
            {coatings.map((id) => {
              const c = f.coatings.items[id];
              const { rows } = f.coatings;
              return (
                <article className="coating-card" key={id}>
                  <h3>
                    {id} <small>{c.full}</small>
                  </h3>
                  <p>{c.text}</p>
                  <dl>
                    {(
                      [
                        [rows.type, id],
                        [rows.thickness, c.thickness],
                        [rows.use, c.use],
                        [rows.uv, c.uv],
                        [rows.gloss, c.gloss],
                        [rows.benefits, c.benefits],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a className="product-link" href="#configurator" onClick={() => chooseCoating(id)}>
                    {f.coatings.choose}
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section alt" id="ral" aria-labelledby="factory-ral">
        <div className="container">
          <SectionHead index="07" title={f.colours.title} titleId="factory-ral" intro={f.colours.text} />
          <div className="ral-layout">
            <ColourPicker texts={f.colours} paint={paint} onPick={pickColour} />
            <div className="ral-preview">
              <figure className="preview-coil">
                <Coil label={`${f.coil}: ${paint.code}`} paint={paint} gloss={config.gloss} />
                <figcaption>{f.colours.onCoil}</figcaption>
              </figure>
              <div className={`preview-row${example ? '' : ' is-single'}`}>
                <figure>
                  <FacadePreview paint={paint} label={f.colours.onFacade} />
                  <figcaption>{f.colours.onFacade}</figcaption>
                </figure>
                {example && (
                  <figure className="preview-life">
                    <Img name={example} alt={f.colours.inLifeAlt.replace('{name}', categoryName)} sizes="(max-width: 1100px) 50vw, 320px" />
                    <figcaption>
                      {f.colours.inLife}: {categoryName}
                    </figcaption>
                  </figure>
                )}
              </div>
              <div className="preview-selected">
                <span
                  className="ral-dot"
                  style={dot(paint)}
                  aria-hidden="true"
                />
                <span>
                  <small>{f.colours.selected}</small>
                  <strong aria-live="polite">{paintText(paint, f)}</strong>
                </span>
                <Button href="#configurator">{f.colours.configure}</Button>
              </div>
              <p className="ral-note">{f.colours.note}</p>
            </div>
          </div>

          <div className="life-block">
            <h3 className="block-title">{f.colours.lifeTitle}</h3>
            <p className="small-copy">{f.colours.lifeIntro}</p>
            <div className="life-grid">
              {lifeGallery.map((name, i) => (
                <div className={`life-item life-${i + 1} reveal`} key={name} style={delay(i * 80)}>
                  <Img name={name} alt={f.colours.lifeAlt} sizes="(max-width: 760px) 100vw, 50vw" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="parameters" aria-labelledby="factory-specs">
        <div className="container specs-grid">
          <SectionHead index="08" title={f.specs.title} titleId="factory-specs" />
          <table className="spec-table coil-specs">
            <thead>
              <tr>
                {f.specs.head.map((h) => (
                  <th scope="col" key={h}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {f.specs.rows.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section alt" id="configurator" aria-labelledby="factory-configurator">
        <div className="container">
          <SectionHead index="09" title={f.configurator.title} titleId="factory-configurator" intro={f.configurator.intro} />
          <Configurator texts={f} config={config} onChange={configure} onQuote={() => fillOrder(latest.current)} />
        </div>
      </section>

      <section className="section" aria-labelledby="factory-why">
        <div className="container">
          <SectionHead index="10" title={f.why.title} titleId="factory-why" />
          <ul className="adv-grid">
            {f.why.items.map((x, i) => {
              const Icon = whyIcons[i] ?? Award;
              return (
                <li key={x.title}>
                  <Icon size={26} strokeWidth={1.4} aria-hidden="true" />
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section alt" aria-labelledby="factory-process">
        <div className="container">
          <SectionHead index="11" title={f.process.title} titleId="factory-process" />
          <ol className="steps">
            {f.process.steps.map((x, i) => (
              <li key={x.title}>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
          <Button variant="red" href="#order" className="factory-cta">
            {f.process.cta}
          </Button>
        </div>
      </section>

      <section className="section" aria-labelledby="factory-faq">
        <div className="container faq-grid">
          <SectionHead index="12" title={f.faq.title} titleId="factory-faq" />
          <div className="faq-list">
            {f.faq.items.map((item, i) => (
              <details className="faq-item" key={item.q} open={i === 0}>
                <summary>
                  <h3>{item.q}</h3>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="order" aria-labelledby="factory-order">
        <div className="container order-grid">
          <div>
            <SectionHead index="13" title={f.order.title} titleId="factory-order" />
            <p className="factory-copy">{f.order.text}</p>
            <address className="order-contacts">
              <small>{f.order.contactTitle}</small>
              {site.phones.map((p) => (
                <a key={p} href={telHref(p)}>
                  {p}
                </a>
              ))}
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="order-map">
                <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                {site.addressText[locale]}
              </a>
            </address>
          </div>
          <OrderForm
            texts={f}
            values={order}
            onChange={(patch) => setOrder((o) => ({ ...o, ...patch }))}
            onReset={() => {
              setOrder(emptyOrder);
              setAttached(false);
            }}
            config={attached ? config : null}
            onDetach={() => setAttached(false)}
          />
        </div>
      </section>
    </div>
  );
}
