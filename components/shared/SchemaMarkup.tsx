import Script from "next/script";

interface SchemaMarkupProps {
  schema: any;
}

export default function SchemaMarkup({ schema }: SchemaMarkupProps) {
  return (
    <Script
      id={`schema-${Math.random().toString(36).substr(2, 9)}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
