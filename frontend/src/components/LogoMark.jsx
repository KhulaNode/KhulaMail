// The compact Don emblem stays legible in the sidebar and on the sign-in screen.
export default function LogoMark({ size = 32 }) {
  return (
    <img src="/don-icon-white.png" alt="" role="img"
      aria-label="The Don Transportation Services (Pty) Ltd"
      width={size} height={size}
      style={{ display: 'block', flexShrink: 0, borderRadius: 5, objectFit: 'cover' }} />
  );
}
