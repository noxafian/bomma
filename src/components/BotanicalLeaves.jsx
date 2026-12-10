import leavesTl from '../assets/leaves-tl.png';
import leavesBr from '../assets/leaves-br.png';

/**
 * Top-left botanical corner watercolor spray extracted from the approved card preview.
 * Anchored to the top-left corner so card height can expand freely without stretching leaves.
 */
export function TopLeftLeaves() {
  return (
    <img
      src={leavesTl}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="leaf-cluster leaf-cluster-tl"
    />
  );
}

/**
 * Bottom-right botanical corner watercolor spray anchored to the bottom-right corner
 * so it automatically moves with the card as height grows.
 */
export function BottomRightLeaves() {
  return (
    <img
      src={leavesBr}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="leaf-cluster leaf-cluster-br"
    />
  );
}
