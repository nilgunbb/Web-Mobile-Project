import { getAvailability } from '../utils/availability';

// Small label for food cards and the details page.
export default function AvailabilityBadge({ listing, period }) {
  const { status, label, remaining } = getAvailability(listing, period);

  return (
    <span className={`availability-badge availability-badge--${status}`}>
      {status === 'available' ? `${remaining} left` : label}
    </span>
  );
}
