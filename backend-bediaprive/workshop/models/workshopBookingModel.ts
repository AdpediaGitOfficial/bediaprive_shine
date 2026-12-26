import mongoose, { Schema, model } from 'mongoose';

export interface IWorkshopBooking {
  workshopId: mongoose.Types.ObjectId;
  bookingDate: string;
  slotId: mongoose.Types.ObjectId;
  bookingNumber: string;
  currency: string;
  taxPercent: number;
  taxAmount: number;
  grandTotal: number;
  userId?: mongoose.Types.ObjectId;
  items: {
    clayTypeId?: mongoose.Types.ObjectId;
    title: string;
    price: number;
    people: number;
    subtotal: number;
  }[];

  totalPeople: number;
  totalAmount: number;

  customer: {
    firstName: string;
    lastName: string;
    companyName?: string;
    notes?: string;
    country: string;
    address: string;
    city: string;
    state?: string;
    phone: string;
    email: string;
  };

  bookingStatus: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';

  isDeleted: boolean;
}

const bookingItemSchema = new Schema(
  {
    optionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    optionTitle: { type: String, required: true },
    price: { type: Number, required: true },
    people: { type: Number, required: true },
    subtotal: { type: Number, required: true },
  },
  { _id: false },
);

const workshopBookingSchema = new Schema<IWorkshopBooking>(
  {
    workshopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'workshop',
      required: true,
    },

    bookingDate: { type: String, required: true },

    slotId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    items: [bookingItemSchema],

    totalPeople: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    bookingNumber: { type: String, unique: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'users',
    },
    currency: { type: String, default: 'AED' },
    taxPercent: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true },
    customer: {
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      companyName: { type: String },
      notes: { type: String },
      country: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String },
      phone: { type: String, required: true },
      email: { type: String, required: true },
    },

    bookingStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },

    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },

    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

workshopBookingSchema.index({ workshopId: 1, bookingDate: 1, slotId: 1 });
workshopBookingSchema.index({ userId: 1 });
const workshopBookingModel = model<IWorkshopBooking>('workshopBookings', workshopBookingSchema);

export default workshopBookingModel;
