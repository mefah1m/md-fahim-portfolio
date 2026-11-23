export interface StructuredDataProps {
  readonly data: Record<string, unknown> | object;
}

export function StructuredData({ data }: StructuredDataProps): React.ReactElement {
  return (
    <script type="application/ld+json">
      {JSON.stringify(data)}
    </script>
  );
}
