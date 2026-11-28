import { Clock, Minus, Plus, Users } from "lucide-react";
import { ARRIVAL_SLOTS, MAX_GUESTS } from "@/lib/constants";

interface PartyControlsProps {
  guests: number;
  arrival: string;
  onGuestsChange: (guests: number) => void;
  onArrivalChange: (arrival: string) => void;
}

export default function PartyControls({
  guests,
  arrival,
  onGuestsChange,
  onArrivalChange,
}: PartyControlsProps) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-4">
      <div>
        <span className="label flex items-center gap-1">
          <Users size={12} /> Guests
        </span>
        <div className="mt-2 flex items-center justify-between border border-white/14 px-2 py-1">
          <button
            aria-label="Fewer guests"
            onClick={() => onGuestsChange(Math.max(1, guests - 1))}
          >
            <Minus size={14} />
          </button>
          <span className="tabular-nums">{guests}</span>
          <button
            aria-label="More guests"
            onClick={() => onGuestsChange(Math.min(MAX_GUESTS, guests + 1))}
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
      <label className="block">
        <span className="label flex items-center gap-1">
          <Clock size={12} /> Arrival
        </span>
        <select
          className="mt-2 w-full"
          value={arrival}
          onChange={(e) => onArrivalChange(e.target.value)}
        >
          {ARRIVAL_SLOTS.map((slot) => (
            <option key={slot}>{slot}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
