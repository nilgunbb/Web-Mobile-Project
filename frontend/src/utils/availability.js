// Stock and expiry rules for FoodRescue listings (FR04, FR07, M08).
// These functions only read data. They never call the API or change state.

const LABELS = {
  available: 'Available',
  sold_out: 'Sold out',
  expired: 'Expired',
  paused: 'Not available right now',
  no_window: 'No pickup window yet',
  archived: 'No longer offered',
};

// listing: one listing from GET /listings or GET /listings/:id
// period:  its pickup window from GET /listings/:id/availability (optional).
//          Pass null if you loaded it and the listing has no window.
export function getAvailability(listing, period, now = new Date()) {
  const remaining = listing.availableQuantity;
  // The API tells us "expired" at load time. If the page stays open,
  // the window can end later, so we also compare the end time ourselves.
  const windowEnded = Boolean(period) && new Date(period.endAt) <= now;

  let status = 'available';
  if (listing.status === 'archived') status = 'archived';
  else if (listing.expired || windowEnded) status = 'expired';
  else if (listing.status === 'inactive') status = 'paused';
  else if (period === null) status = 'no_window';
  else if (remaining === 0) status = 'sold_out';
  else if (!listing.requestable) status = 'paused';

  return {
    status,
    label: LABELS[status],
    remaining,
    canReserve: status === 'available',
  };
}

// Returns an error message, or '' when the quantity is fine.
// value can be a string because form inputs give strings.
export function getQuantityError(value, remaining) {
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1) {
    return 'Enter a whole number, 1 or more.';
  }
  if (quantity > remaining) {
    return remaining === 0
      ? 'This food is sold out.'
      : `Only ${remaining} left. Choose a smaller quantity.`;
  }
  return '';
}

// Turns a backend error into a message the user can understand.
// error is the "error" object from the API: { code, message, details }
export function getStockErrorMessage(error) {
  switch (error.code) {
    case 'INSUFFICIENT_CAPACITY':
      return `Not enough packages: ${error.details.requestedQuantity} requested, ` +
        `${error.details.availableQuantity} left.`;
    case 'AVAILABILITY_EXPIRED':
      return 'The pickup window has ended.';
    case 'AVAILABILITY_INACTIVE':
      return 'Pickup is not available for this food right now.';
    case 'LISTING_INACTIVE':
      return 'This listing is no longer active.';
    default:
      return error.message;
  }
}
