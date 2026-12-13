import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title =
    searchParams.get('title') ||
    'Read-only cloud infrastructure audits for software teams';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B1F3A',
          color: '#F8FAFC',
          padding: '64px 72px',
          border: '12px solid #0A8FA8',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid #1E3A5F',
            paddingBottom: '24px',
          }}
        >
          <div style={{ fontSize: 34, fontFamily: 'sans-serif', fontWeight: 700 }}>
            InfraEnc
          </div>
          <div
            style={{
              fontSize: 18,
              color: '#38BDF8',
              fontFamily: 'monospace',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            AWS · AZURE · GOOGLE CLOUD
          </div>
        </div>

        <div
          style={{
            fontSize: 52,
            lineHeight: 1.16,
            fontFamily: 'sans-serif',
            fontWeight: 700,
            maxWidth: '940px',
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #1E3A5F',
            paddingTop: '24px',
            fontSize: 20,
            color: '#CBD5E1',
            fontFamily: 'monospace',
          }}
        >
          <span>Cost · Backups · Monitoring · Reliability</span>
          <span>5–10 working days · Read-only access</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
