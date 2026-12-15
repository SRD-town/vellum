import './Stamps.css';
import { RollsBy } from '@randsum/ui/react/rolls-by';
import { JrvsWorksStamp } from '@kithtown/ui/react/jrvs-works-stamp';
import { showStamps } from './showStamps';

/**
 * The family stamps on every setup screen: Rolls by RANDSUM, since Vellum's
 * dice roll through RANDSUM, then JRVS.works (from @kithtown/ui). They sit in the
 * setup bar, so they take no room of their own. Plain links: nothing loads
 * from the network. Each opens in a new tab, so setup and the camera stay
 * put; inside the OBS source, where a link would replace the overlay, they
 * are left out.
 */
export function Stamps() {
  if (!showStamps()) return null;
  return (
    <div className="stamps">
      <RollsBy target="_blank" />
      <JrvsWorksStamp target="_blank" />
    </div>
  );
}
