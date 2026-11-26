import { Icon } from "./Icon";

export interface SourceChipProps {
  /** Nome do documento, como a organização o carregou. */
  document: string;
  page?: number | string;
  /** Ligação para abrir o documento no trecho citado. */
  href?: string;
}

export function SourceChip({ document, page, href }: SourceChipProps) {
  const label = document + (page ? ` · p. ${page}` : "");
  const content = <><Icon name="file" size={14} /><span>{label}</span></>;
  return href
    ? <a className="ft-source" href={href} title={`Fonte: ${label}`}>{content}</a>
    : <span className="ft-source" title={`Fonte: ${label}`}>{content}</span>;
}
