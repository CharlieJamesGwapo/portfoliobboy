import { oneRidePreview } from './productPreviewData.js'

// Published customer and rider screenshots contain demonstration data.
export const oneRideStory = {
  headline: 'One local service. Connected customer, rider and operations workflows.',
  introduction: 'Biyaheng Bali (formerly OneRide) brings motorcycle ride booking, parcel delivery, ride sharing and local-store orders together for Balingasag. My work connects the mobile experience with the API, web clients and administrative tools behind it.',
  contributions: [
    { title: 'Customer and rider experiences', text: 'Built mobile workflows with React Native and Expo, including maps, fare estimates, scheduled and recurring bookings.' },
    { title: 'The API and data layer', text: 'Built the Go/Gin backend with PostgreSQL and GORM, using OTP and JWT authentication and WebSockets for rider tracking.' },
    { title: 'Web and daily operations', text: 'Built React and TypeScript web and administrative workflows alongside rider and store operations, payments, ratings and SOS features.' },
  ],
  walkthrough: oneRidePreview.allScreenshots,
  sourceNote: oneRidePreview.sourceNote,
  evidence: [
    { title: 'Published customer app', detail: 'The Android app is publicly listed on Google Play. The listing describes ride booking, delivery, ride sharing, local stores and GPS tracking.', href: oneRidePreview.sourceUrl, label: 'View the Google Play listing' },
    { title: 'Public product website', detail: 'The existing public product website provides additional service context. The current app name and screenshot evidence come from Google Play.', href: 'https://landing-oneride.vercel.app/', label: 'Explore the public website' },
  ],
  checkedAt: oneRidePreview.checkedAt,
}
