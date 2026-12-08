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
          backgroundColor: '#F7F5F0',
          color: '#14171F',
          padding: '64px 72px',
          border: '16px solid #14171F',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid #E3DFD6',
            paddingBottom: '24px',
          }}
        >
          <div style={{ fontSize: 34, fontFamily: 'Georgia, serif', fontWeight: 500 }}>
            InfraEnc
          </div>
          <div
            style={{
              fontSize: 18,
              color: '#0E7C66',
              fontFamily: 'monospace',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            AWS · AZURE · GOOGLE CLOUD
          </div>
        </div>

        <div
          style={{
            fontSize: 54,
            lineHeight: 1.15,
            fontFamily: 'Georgia, serif',
            fontWeight: 500,
            maxWidth: '920px',
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #E3DFD6',
            paddingTop: '24px',
            fontSize: 20,
            color: '#4A505C',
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

