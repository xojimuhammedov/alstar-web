// Visuals for the coating plant page: ACP layers diagram and the ten application cards.
import type { ApplicationId } from '../../content/factory';
import { Img } from '../ui';

/** Exploded view of an ACP panel; numbers match the list next to it. */
export function AcpLayers({ label }: { label: string }) {
  return <Img name="factory-acp-layers" alt={label} className="acp-layers" sizes="(max-width: 1100px) 100vw, 35vw" />;
}

export function ApplicationArt({ id, label }: { id: ApplicationId; label: string }) {
  return <Img name={`app-${id}`} alt={label} className="app-art" sizes="(max-width: 760px) 124px, (max-width: 1280px) 33vw, 20vw" />;
}
