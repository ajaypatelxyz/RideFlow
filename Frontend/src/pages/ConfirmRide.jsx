const ConfirmRide = ({pickup, destination, vehicle, onConfirm, isSubmitting = false, error = ''}) => {
  return (
    <>
      <div className="flex shrink-0 justify-center">
        <span className="flex size-24 items-center justify-center rounded-full bg-[#f5f4ef] text-6xl" aria-hidden="true">
          {vehicle.icon}
        </span>
      </div>

      <div className="mt-2 min-h-0 flex-1 divide-y divide-[#ecebe5] overflow-y-auto">
        <div className="flex items-start gap-3 py-3">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f0f1ec] text-[#315d67]" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-4" fill="none">
              <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#19323a]">{pickup}</p>
            <p className="mt-0.5 text-xs text-[#697572]">Pickup location</p>
          </div>
        </div>

        <div className="flex items-start gap-3 py-3">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f9e9e5] text-[#d96950]" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-4" fill="none">
              <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="9" r="2.2" fill="currentColor" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#19323a]">{destination}</p>
            <p className="mt-0.5 text-xs text-[#697572]">Destination</p>
          </div>
        </div>

        <div className="flex items-center gap-3 py-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f0f1ec] text-xs font-bold text-[#536562]" aria-hidden="true">
            ₹
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#19323a]">{vehicle.price}</p>
            <p className="mt-0.5 text-xs text-[#697572]">Estimated fare · Cash</p>
          </div>
          <span className="rounded-full bg-[#f5f4ef] px-2.5 py-1 text-xs font-semibold text-[#536562]">
            {vehicle.name}
          </span>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-[#a64131]">{error}</p>
      )}

      <button
        type="button"
        onClick={onConfirm}
        disabled={isSubmitting}
        className="mt-3 flex min-h-12 w-full shrink-0 items-center justify-center rounded-xl bg-[#315d43] px-4 text-sm font-bold text-white transition-colors hover:bg-[#274c36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96950] disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? 'Requesting ride…' : 'Confirm ride'}
      </button>
    </>
  )
}

export default ConfirmRide
