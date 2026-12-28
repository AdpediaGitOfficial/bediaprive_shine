"use client";

import { useMemo, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PackageOption, useBooking } from "@/hooks/useBooking";
import DatePicker from "../ui/DatePicker";
import TimePicker from "./TimePicker";
import GuestPicker from "./GuestPicker";
import PackageSelect from "./PackageSelect";
import { Content } from "../ui";
import { Experience } from "@/types";
import { BookingRefusedError, getWorkshopAvailability, createWorkshopBooking } from "@/services/api";
import { usePackageContext } from "@/contexts/PackageContext";
import BillingModal from "./BllingModal";

interface BookingFormProps {
  experience: Experience;
}

export default function BookingForm({ experience }: BookingFormProps) {
  const router = useRouter();
  const { selectedPackageId } = usePackageContext();

  const packages: PackageOption[] = useMemo(
    () =>
      experience?.options?.map((p) => ({
        _id: p._id,
        title: p.title,
        price: p.price,
      })) || [],
    [experience?.options]
  );

  const { state, actions } = useBooking(packages);

  const [errors, setErrors] = useState<{ date?: string; time?: string; slot?: string }>({});
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [showBillingModal, setShowBillingModal] = useState(false);
  // biggest group that can still book the chosen date and time
  const [largestGroup, setLargestGroup] = useState<number | null>(null);
  const [availabilityVersion, setAvailabilityVersion] = useState(0);

  const [bookingStatus, setBookingStatus] = useState<{
    loading?: boolean;
    success?: string;
    error?: string;
  }>({});

  // update package from package cards when context changes
  useEffect(() => {
    if (selectedPackageId && packages.find((p) => p._id === selectedPackageId) && state.packageId !== selectedPackageId) {
      actions.setPackageId(selectedPackageId);
    }
  }, [selectedPackageId]);

  // normalize slots
  const displaySlots = useMemo(() => {
    return (experience?.defaultSlots || []).map((s: any) => ({
      ...s,
      id: s.id ?? s._id,
    }));
  }, [experience?.defaultSlots]);

  // clear date error
  useEffect(() => {
    if (state.date && errors.date) {
      setErrors((prev) => ({ ...prev, date: undefined }));
    }
  }, [state.date]);

  // clear time error
  useEffect(() => {
    if (state.time && errors.time) {
      setErrors((prev) => ({ ...prev, time: undefined }));
    }
  }, [state.time]);

  // show what is still free as soon as a date and time are chosen
  useEffect(() => {
    setLargestGroup(null);
    const workshopId = (experience as any)._id ?? (experience as any).id;
    if (!state.date || !state.time || !workshopId) return;

    let ignore = false;
    getWorkshopAvailability({
      slotId: state.time,
      workshopId,
      bookingDate: state.date,
      guests: 2,
    })
      .then((res) => {
        const count = res?.raw?.result?.availableCount;
        if (!ignore && typeof count === "number") setLargestGroup(count);
      })
      // only a hint: the real check runs on submit
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [state.date, state.time, availabilityVersion, experience]);

  // clear the guests error once the number, date or time changes
  useEffect(() => {
    setErrors((prev) => (prev.slot ? { ...prev, slot: undefined } : prev));
  }, [state.guests, state.date, state.time]);

function toISODateOnly(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
  // SUBMIT HANDLER
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setAvailabilityError(null);

    const newErrors: { date?: string; time?: string } = {};

    if (!state.date) newErrors.date = "Please select a date";
    if (!state.time) newErrors.time = "Please select a time slot";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {

      setAvailabilityLoading(true);

      const workshopId = (experience as any)._id ?? (experience as any).id;

      const res = await getWorkshopAvailability({
        slotId: state.time,
        workshopId,
        bookingDate: state.date!,
        guests: state.guests,
      });

      const result = res?.raw?.result;

      if (!result) {
        setAvailabilityError("Invalid availability response");
        return;
      }

      // no room for this group
      if (!result.available) {
        const reason = result.reason || "Selected time slot is not available";
        // another number of guests may still fit, so point at the guests field
        setErrors(result.availableCount > 0 ? { slot: reason } : { time: reason });
        setAvailabilityVersion((v) => v + 1);
        return;
      }

      // open billing modal
      setShowBillingModal(true);

    } catch (err) {
      console.error("Availability error:", err);
      setAvailabilityError("Failed to check availability");
    } finally {
      setAvailabilityLoading(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="bg-black border border-white/20 px-4 sm:px-10 py-8 sm:py-12 text-white max-w-4xl mx-auto"
      >

        {/* DATE */}
        <Content className="font-viaoda mb-5">Select Date</Content>

        <DatePicker
          value={state.date}
          onChange={actions.setDate}
          nonAvailabilityDays={experience?.nonAvailabilityDays}
        />

        {errors.date && (
          <p className="text-red-400 text-sm mt-2">{errors.date}</p>
        )}

        {/* TIME */}
        <div className="mt-9">

          <Content className="font-viaoda mb-5">Select Time</Content>

          {availabilityError && (
            <div className="mb-3 text-sm text-red-300">
              {availabilityError}
            </div>
          )}

          <TimePicker
            slots={displaySlots as any}
            value={state.time}
            onChange={actions.setTime}
          />

          {errors.time && (
            <p className="text-red-400 text-sm mt-2">{errors.time}</p>
          )}

        </div>

        {/* GUESTS */}
        <div className="mt-9">

          <Content className="font-viaoda mb-5">Number Of Guests</Content>

          <GuestPicker
            guests={state.guests}
            onChange={actions.setGuests}
          />

          {largestGroup !== null && !errors.slot && !errors.time && (
            <p className="text-white/60 text-sm mt-3" aria-live="polite">
              {largestGroup > 0
                ? `Available for up to ${largestGroup} guests at this time`
                : "This time is fully booked. Please choose another time"}
            </p>
          )}

          {errors.slot && (
            <p className="text-red-400 text-sm mt-2">{errors.slot}</p>
          )}


        </div>

        {/* PACKAGE */}
        <div className="mt-9">

          <Content className="font-viaoda mb-5">Select Package</Content>

          <PackageSelect
            value={state.packageId}
            onChange={actions.setPackageId}
            options={packages}
          />

        </div>

        {/* TOTAL */}
        <div className="mt-10 -mx-4 sm:-mx-10 px-4 sm:px-10 border-t border-white/20 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between">

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full">

            <Content className="font-viaoda mb-2">Total Price</Content>

            <div className="text-right">

              <div className="text-xl sm:text-2xl font-semibold">
                AED {state.total.toLocaleString()}
              </div>

              <div className="text-base sm:text-lg text-white/50">
                {state.guests} guests ×{" "}
                {state.packageId
                  ? packages.find((p) => p._id === state.packageId)?.title
                  : "No package selected"}
              </div>
              <div className="text-base sm:text-lg text-white/50">
               (VAT excluded)
              </div>

            </div>

          </div>

        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={availabilityLoading}
          className="w-full py-3 sm:py-4 text-lg sm:text-xl font-viaoda tracking-wide transition bg-white text-black mt-9 disabled:opacity-40"
        >
          {availabilityLoading ? "Checking availability..." : "CONFIRM & PAY"}
        </button>

        {bookingStatus.error && (
          <p className="text-red-400 text-sm mt-2">{bookingStatus.error}</p>
        )}

      </form>

      <BillingModal
        open={showBillingModal}
        onClose={() => setShowBillingModal(false)}
        onSubmit={async (billingData) => {
          console.log("billingData from modal", billingData);
          console.log("current booking state", {
            date: state.date,
            time: state.time,
            packageId: state.packageId,
            guests: state.guests,
            experienceId: (experience as any)._id ?? (experience as any).id,
          });

          // build the payload according to backend expectations
          const workshopId = (experience as any)._id ?? (experience as any).id;
          if (!workshopId || !state.date || !state.time) {
            console.error("Missing booking info", {
              workshopId,
              date: state.date,
              time: state.time,
            });
            return;
          }

          const payload = {
            workshops: [
              {
                workshopId,
                bookingDate: toISODateOnly(state.date),
                slotId: state.time,
                items: [
                  {
                    optionId: state.packageId || "",
                    people: state.guests,
                  },
                ],
              },
            ],
            customer: {
              firstName: billingData.firstName,
              lastName: billingData.lastName,
              address:
                billingData.address,
              phone: billingData.phone,
              email: billingData.email,
            },
          };

          try {
            console.log("Booking payload", payload);
            setBookingStatus({ loading: true });
            const result = await createWorkshopBooking(payload);
            if (result.checkoutUrl) {
              window.location.href = result.checkoutUrl;
              setBookingStatus({ success: "Booking completed successfully" });
              setShowBillingModal(false);
            } 
          } catch (err: any) {
            console.error("Booking failed", err);
            if (err instanceof BookingRefusedError) {
              // e.g. somebody else took the room meanwhile: stay on the form
              setShowBillingModal(false);
              setErrors({ slot: err.message });
              setAvailabilityVersion((v) => v + 1);
              return;
            }
            const msg = err?.message || "Booking error";
            setBookingStatus({ error: msg });
            // navigate to failure route with message
            router.push(`/failure?error=${encodeURIComponent(msg)}`);
          } finally {
            setBookingStatus((s) => ({ ...s, loading: false }));
          }
        }}
      />
    </>
  );
}