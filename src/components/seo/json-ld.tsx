export interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Serializes Schema.org JSON-LD cleanly into the document for search engines.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
