import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Mercury — find your next game in Mumbai';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/assets/brand/wordmark-social.png'));
  return new ImageResponse(
    <div style={{
      width: '100%', height: '100%', display: 'flex', position: 'relative',
      flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden',
      padding: '58px 72px 68px', background: '#EDE5D6', color: '#292D28',
      fontFamily: 'Arial, sans-serif',
    }}>
      <img src={`data:image/png;base64,${logo.toString('base64')}`} alt="" width={285} height={65} />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 23, fontWeight: 700, letterSpacing: 3, marginBottom: 18 }}>MUMBAI SPORTS CALENDAR</div>
        <div style={{ fontSize: 83, lineHeight: 1.04, fontWeight: 800, letterSpacing: -4 }}>Find your next game.</div>
        <div style={{ fontSize: 28, marginTop: 15 }}>Tournaments, leagues and social games around Mumbai.</div>
      </div>
      <div style={{ width: 165, height: 8, background: '#C77959' }} />
      <div style={{ position: 'absolute', top: 55, right: -150, width: 590, height: 155, border: '2px solid #C77959', opacity: 0.7, transform: 'rotate(-22deg)' }} />
    </div>,
    size,
  );
}
