import ganeshaGold from '../assets/ganesha-gold.png';
import { GoldSwastik } from './SacredOmSwastik.jsx';

/**
 * Shared Ganesha + flanking Swastik + Mantra centerpiece used in both
 * the Opening Greeting screen and the Main Invitation header.
 */
export default function GaneshaEmblem({ mantra, compact = false }) {
  return (
    <div className={`ganesha-emblem ${compact ? 'ganesha-emblem-compact' : ''}`}>
      <div className="opening-ganesha-lockup">
        <GoldSwastik className="opening-side-swastik" />
        <div className="opening-ganesha-halo">
          <img src={ganeshaGold} alt="Lord Ganesha" className="opening-ganesha-img" />
        </div>
        <GoldSwastik className="opening-side-swastik" />
      </div>
      {mantra && <p className="opening-mantra">{mantra}</p>}
    </div>
  );
}
