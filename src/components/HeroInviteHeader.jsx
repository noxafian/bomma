import GaneshaEmblem from './GaneshaEmblem.jsx';

/**
 * Top invitation header displaying the Ganesha + Swastik emblem above
 * the host family greeting with a staggered gentle bloom entrance.
 */
export default function HeroInviteHeader({ data }) {
  const { mantra, eyebrow, hostName, inviteLine, eventTitle, ceremonyTag, quickSummary } = data;

  return (
    <header className="hero-invite-header">
      <div className="hero-bloom hero-bloom-1">
        <GaneshaEmblem mantra={mantra} compact />
      </div>

      <span className="hero-eyebrow hero-bloom hero-bloom-2">{eyebrow}</span>
      <p className="hero-host-name hero-bloom hero-bloom-3">{hostName}</p>
      <p className="hero-invite-verb hero-bloom hero-bloom-4">{inviteLine}</p>
      <h1 className="hero-event-title hero-bloom hero-bloom-5">{eventTitle}</h1>
      <span className="hero-ceremony-tag hero-bloom hero-bloom-6">{ceremonyTag}</span>

      <div className="hero-quick-summary hero-bloom hero-bloom-7">
        <span className="hero-summary-pill">{quickSummary}</span>
      </div>
    </header>
  );
}
