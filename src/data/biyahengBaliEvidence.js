// Current official listing imagery, collected through Chrome on 3 December 2026.
// Original exported WebP bytes and source hashes: public/projects/biyaheng-bali/provenance.json.
const screen = (number, id, label, title, detail, observation, audience = 'customer') => ({
  id, label, title, detail, observation, audience,
  src: `/projects/biyaheng-bali/google-play-${String(number).padStart(2, '0')}-preview.webp`,
  originalSrc: `/projects/biyaheng-bali/google-play-${String(number).padStart(2, '0')}.webp`,
  alt: `Biyaheng Bali official Google Play screenshot ${number}: ${title}`,
  width: 540, height: 960,
})
export const biyahengBaliEvidence = {
  name: 'Biyaheng Bali', previousName: 'OneRide', publisher: 'OMJI',
  sourceLabel: 'Official Google Play listing',
  sourceUrl: 'https://play.google.com/store/apps/details?id=com.oneridebalingasag.app',
  checkedAt: '3 December 2026', checkedDate: '2026-12-03',
  icon: '/projects/biyaheng-bali/app-icon.webp',
  note: 'Official store imagery with demonstration accounts and example values. These screens document published product flows; they are not a live trip, completed transaction or customer outcome.',
  screenshots: [
    screen(1, 'home', 'Home', 'Rides, parcels and stores', 'The starting screen brings ride booking, errands, pickup, delivery and local stores into one app.', 'Visible: service choices, a destination prompt, saved places and store discovery.'),
    screen(2, 'fare', 'Fare', 'Know the fare first', 'A pickup and drop-off route leads into a price breakdown before the booking action.', 'Visible: route map, estimated travel distance/time, fare components and payment choice. Prices are screenshot examples.'),
    screen(3, 'rider', 'Rider', 'Choose your rider', 'A rider-selection screen supports selecting a nearby rider or requesting an available rider.', 'Visible: a demo rider, rating, vehicle details, estimated distance and selection controls.'),
    screen(4, 'pin', 'PIN', 'Check your rider by PIN', 'The ride screen presents a verification PIN to share only with the assigned rider.', 'Visible: pickup/drop-off map, rider card, verification PIN, order details and cancellation control. The PIN is example data.'),
    screen(5, 'tracking', 'Tracking', 'Follow your trip live', 'The published ride interface shows the rider and route together with the current trip status.', 'Visible: mapped route, rider marker and an on-the-way state. This is store imagery, not a live location feed.'),
    screen(6, 'delivery', 'Delivery', 'Send it with Pahatod', 'A delivery request collects pickup, drop-off, recipient and parcel information.', 'Visible: recipient fields, item description, category choices and approximate weight.'),
    screen(7, 'stores', 'Stores', 'Order from local stores', 'The cart brings a local store, delivery address, item quantities and total together before checkout.', 'Visible: a sample store, example food items, item totals and the place-order action. No completed sale is shown.'),
    screen(8, 'rider-console', 'Rider console', 'Ride with Biyaheng Bali', 'The rider workspace presents the job and service fee before the rider chooses whether to accept.', 'Visible: online state, request route, example service fee, pickup note and accept/decline controls.', 'rider'),
  ],
}
