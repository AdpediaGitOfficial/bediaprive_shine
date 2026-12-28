"use client";

import countryList from "react-select-country-list";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "../ui/label";

export interface BillingModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}


const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address: z.string().min(1, "Address is required"),
  phone: z.string().min(7, "Phone number required"),
  email: z.string().email("Invalid email"),
});

export type FormData = z.infer<typeof schema>;

export default function BillingModal({ open, onClose, onSubmit }: BillingModalProps) {

  const countries = useMemo(() => countryList().getData(), []);

  // prevent background scrolling when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      // cleanup in case component unmounts while open
      document.body.style.overflow = "";
    };
  }, [open]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-ink/80 p-3 z-50 flex items-center justify-center">

      <div className="bg-pale rounded-[28px] text-ink w-full lg:max-w-3xl sm:max-w-xl md:max-w-2xl p-6 sm:p-10 max-h-[100vh] md:max-h-[calc(100vh-2rem)] overflow-auto">

        <div className="flex justify-between mb-8">
          <h2 className="text-3xl tracking-[-0.02em]">Billing Details</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="w-11 h-11 -mt-2 -mr-2">✕</button>
        </div>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("Billing modal submit", data);
            onSubmit(data);
          })}
          className="space-y-6"
        >

          {/* NAME */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <Label>First Name *</Label>
              <Input className="h-12 mt-2 rounded-xl border-ink/30 bg-white/60 text-base md:text-base focus-visible:ring-clay" {...register("firstName")} />
              {errors.firstName && (
                <p className="text-red-700 text-sm">{errors.firstName.message}</p>
              )}
            </div>

            <div>
              <Label>Last Name *</Label>
              <Input className="h-12 mt-2 rounded-xl border-ink/30 bg-white/60 text-base md:text-base focus-visible:ring-clay" {...register("lastName")} />
              {errors.lastName && (
                <p className="text-red-700 text-sm">{errors.lastName.message}</p>
              )}
            </div>

          </div>

          {/* ADDRESS */}
          <div>
            <Label>Address *</Label>
            <Input className="h-12 mt-2 rounded-xl border-ink/30 bg-white/60 text-base md:text-base focus-visible:ring-clay" {...register("address")} />
            {errors.address && (
              <p className="text-red-700 text-sm">{errors.address.message}</p>
            )}
          </div>


          {/* CONTACT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <Label>Phone *</Label>
              <Input className="h-12 mt-2 rounded-xl border-ink/30 bg-white/60 text-base md:text-base focus-visible:ring-clay" {...register("phone")} />
              {errors.phone && (
                <p className="text-red-700 text-sm">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <Label>Email *</Label>
              <Input className="h-12 mt-2 rounded-xl border-ink/30 bg-white/60 text-base md:text-base focus-visible:ring-clay" {...register("email")} />
              {errors.email && (
                <p className="text-red-700 text-sm">{errors.email.message}</p>
              )}
            </div>

          </div>

         <button
          type="submit"
          className="btn-clay w-full mt-9 disabled:opacity-40"
        >
            Continue to payment
            </button>
  
        </form>

      </div>
    </div>
  );
}