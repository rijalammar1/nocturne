"use client";
import "@/app/booking.css";
import { useBooking } from "@/hooks/useBooking";
import { useI18n } from "@/lib/i18n";
import BookingStrip from "./layout/BookingStrip";
import Header from "./layout/Header";
import HoldTimer from "./layout/HoldTimer";
import StepFooter from "./layout/StepFooter";
import ConfirmationStep from "./steps/ConfirmationStep";
import DateStep from "./steps/DateStep";
import DetailsStep from "./steps/DetailsStep";
import MenuStep from "./steps/MenuStep";
import ReviewStep from "./steps/ReviewStep";
import TableStep from "./steps/TableStep";

interface ReservationProps {
  /** Event to have selected when the wizard opens (e.g. from the home page). */
  initialEventId?: string | null;
}

export default function Reservation({
  initialEventId = null,
}: ReservationProps) {
  const booking = useBooking(initialEventId);
  const { t } = useI18n();
  const { step, summary, bill } = booking;
  const showHold =
    booking.holdUntil !== null &&
    step !== "night" &&
    step !== "details" &&
    step !== "confirmed";
  const showStrip =
    booking.event !== null && step !== "night" && step !== "confirmed";

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Soft accent glow in the corner for depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: "var(--color-acid)" }}
      />

      <Header
        step={step}
        stepIndex={booking.stepIndex}
        onNavigate={booking.goTo}
      />

      <main className="relative mx-auto max-w-7xl px-5 py-10 md:px-10">
        {showHold && (
          <HoldTimer
            expiresAt={booking.holdUntil!}
            onExpire={booking.expireHold}
          />
        )}
        {booking.holdExpired && step === "table" && (
          <p
            role="status"
            className="mb-6 border border-red-400/60 px-4 py-2 text-sm text-red-300"
          >
            {t.hold.expired}
          </p>
        )}

        {showStrip && booking.event && (
          <BookingStrip
            event={booking.event}
            guests={booking.guestsInput}
            arrival={booking.arrivalInput}
            table={booking.table}
            total={bill ? bill.total : null}
          />
        )}

        {/* Remounted on every step change so the body slides in */}
        <div key={step} className="step-enter">
          {step === "night" && (
            <DateStep
              event={booking.event}
              onSelectEvent={booking.selectEvent}
            />
          )}
          {step === "details" && booking.event && (
            <DetailsStep
              event={booking.event}
              guests={booking.guestsInput}
              name={booking.name}
              arrival={booking.arrivalInput}
              splitBill={booking.splitBill}
              onGuests={booking.setGuests}
              onName={booking.setName}
              onArrival={booking.setArrival}
              onSplitBill={booking.setSplitBill}
              onChangeDate={() => booking.goTo("night")}
            />
          )}
          {step === "table" && booking.event && (
            <TableStep
              table={booking.table}
              guests={booking.guests}
              demand={booking.demand}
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
          {step === "review" && summary && bill && (
            <ReviewStep
              summary={summary}
              bill={bill}
              onMethod={booking.setPaymentMethod}
              onApplyCode={booking.applyCode}
              onRemoveCode={booking.removeCode}
              onEditOrders={() => booking.goTo("menu")}
              onConfirm={booking.confirm}
            />
          )}
          {step === "confirmed" && summary && bill && booking.code && (
            <ConfirmationStep
              summary={summary}
              bill={bill}
              code={booking.code}
              onReset={booking.reset}
            />
          )}
        </div>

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
