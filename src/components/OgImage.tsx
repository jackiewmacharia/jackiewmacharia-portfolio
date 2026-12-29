interface OgImageProps {
  title: string;
  description: string;
  tags?: string[];
  // 'site' is the default card (og-default.png): larger text, no wrapping limits
  variant?: 'post' | 'site';
}

const textStyles = {
  post: {
    title: { fontSize: 64, maxWidth: 900 },
    description: { fontSize: 24, lineHeight: 1.4, maxWidth: 820 },
  },
  site: {
    title: { fontSize: 72 },
    description: { fontSize: 28 },
  },
};

export default function OgImage({ title, description, tags = [], variant = 'post' }: OgImageProps) {
  const text = textStyles[variant];
  return (
    <div
      style={{
        width: 1200,
        height: 630,
        background: '#09090b',
        display: 'flex',
        flexDirection: 'column',
        padding: '60px',
        fontFamily: 'Inter',
      }}
    >
      <div style={{ color: '#fbbf24', fontSize: 20, fontWeight: 400 }}>
        jackiewmacharia.dev
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            color: '#f4f4f5',
            fontWeight: 700,
            lineHeight: 1.1,
            ...text.title,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: '#a1a1aa',
            fontWeight: 400,
            ...text.description,
          }}
        >
          {description}
        </div>
      </div>

      {tags.length > 0 && (
        <div style={{ display: 'flex', gap: 16 }}>
          {tags.slice(0, 5).map((tag, i) => (
            <span key={i} style={{ color: '#a1a1aa', fontSize: 18 }}>
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
