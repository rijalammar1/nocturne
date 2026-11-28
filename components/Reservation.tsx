"use client";
import { useBooking } from "@/hooks/useBooking";
import Header from "./layout/Header";
import StepFooter from "./layout/StepFooter";
import ConfirmationStep from "./steps/ConfirmationStep";
import DateStep from "./steps/DateStep";
import MenuStep from "./steps/MenuStep";
import ReviewStep from "./steps/ReviewStep";
import TableStep from "./steps/TableStep";

export default function Reservation() {
  const booking = useBooking();
  const { step, summary } = booking;

  return (
    <div className="min-h-screen">
      <Header
        step={step}
        stepIndex={booking.stepIndex}
        onNavigate={booking.goTo}
        onHome={booking.reset}
      />

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        {step === "night" && (
          <DateStep
            event={booking.event}
            guests={booking.guests}
            arrival={booking.arrival}
            onSelectEvent={booking.selectEvent}
            onGuestsChange={booking.setGuests}
            onArrivalChange={booking.setArrival}
          />
        )}
        {step === "table" && booking.event && (
          <TableStep
            table={booking.table}
            guests={booking.guests}
            statusOf={booking.statusOf}
            onPick={booking.selectTable}
          />
        )}
        {step === "menu" && (
          <MenuStep
            cart={booking.cart}
            lines={booking.lines}
            totals={booking.totals}
            onQuantityChange={booking.changeQuantity}
            onTimeChange={booking.changeServingTime}
          />
        )}
        {step === "review" && summary && (
          <ReviewStep
            summary={summary}
            onEditOrders={() => booking.goTo("menu")}
            onConfirm={booking.confirm}
          />
        )}
        {step === "confirmed" && summary && booking.code && (
          <ConfirmationStep
            summary={summary}
            code={booking.code}
            onReset={booking.reset}
          />
        )}

        {step !== "confirmed" && (
          <StepFooter
            canGoBack={booking.stepIndex > 0}
            canContinue={booking.canContinue}
            showContinue={step !== "review"}
            onBack={booking.back}
            onNext={booking.next}
          />
        )}
      </main>
    </div>
  );
}
