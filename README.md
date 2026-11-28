# NOCTURNE

```
npm install
npm run dev
```

## Structure
```
app/                 Next.js entry (layout, page, globals.css)
hooks/useBooking.ts  All reservation state + actions
lib/
  types.ts           Shared domain types
  constants.ts       Slots, steps, limits
  booking.ts         Pure logic: table status, timeline, totals, cart
  calendar.ts        Month grid helpers
  format.ts          Currency / date formatting
  data/              Mock tables, events, menu
components/
  Reservation.tsx    Orchestrator (picks the step to render)
  layout/            Header, StepFooter
  steps/             One component per booking step (+ small parts)
  venue/             3D scene, camera rig, floor plan, legend
  ui/                Timeline, DetailList
```
