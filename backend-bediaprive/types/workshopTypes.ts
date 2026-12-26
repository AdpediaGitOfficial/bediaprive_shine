import { Document, Types } from 'mongoose';

/* ---------------- TIME SLOT ---------------- */
export interface ITimeSlot {
  label: string;
  startTime: string;
  endTime: string;
  capacity: number;
  booked: number;
}

/* ---------------- WORKSHOP DATE ---------------- */
export interface IWorkshopDate {
  date: string;
  slots: ITimeSlot[];
}

/* ---------------- WORKSHOP OPTION ---------------- */
export interface IWorkshopOption {
  _id?: Types.ObjectId;
  clayType?: string | null;
  title: string;
  price: number;
  currency?: string | null;
  priceDescription?: string | null;
  description?: string | null;
  inclusions?: string[] | undefined;
  image?: string;
}

export interface IWorkshopOptionBody {
  clayType?: string | null;
  title: string;
  price: number;
  currency?: string | null;
  priceDescription?: string | null;
  description?: string | null;
  inclusions?: string[] | undefined;
  image?: string;
}

/* ---------------- FAQ ---------------- */
export interface IFaq {
  question: string;
  answer: string;
}
export interface IDefaultSlot {
  _id?: Types.ObjectId;
  label: string; // Morning / Evening
  startTime: string; // "10:00"
  endTime: string; // "12:00"
  capacity: number;
}

export interface IWorkshopInclude {
  title: string;
  icon?: string;
}

export interface IDefaultSlotBody {
  label: string;
  startTime: string;
  endTime: string;
  capacity?: number;
}

export interface IWorkshopImage {
  image: string;
  title?: string;
}
/* ---------------- MAIN WORKSHOP MODEL ---------------- */
export interface IWorkshopModel extends Document {
  title: string;
  slug: string;
  bannerImage?: string;
  images: IWorkshopImage[];
  categoryId: Types.ObjectId;
  shortDescription: string;
  description: string;
  overview?: string;
  defaultSlots: IDefaultSlot[];
  options: IWorkshopOption[];

  nonAvailabilityDates: string[];
  nonAvailabilityDays: string[];
  type?: string;
  // faq: IFaq[];
  // termsAndConditions: string;
  showOnHomepage?: boolean;
  isActive: boolean;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  includes?: IWorkshopInclude[];
  journeyImage?: string[];
}

/* ---------------- REQUEST BODY (CREATE / UPDATE) ---------------- */
export interface IWorkshopBody {
  title: string;
  bannerImage?: string | null;
  images: IWorkshopImage[];
  categoryId: string;
  shortDescription: string;
  description: string;
  overview?: string;
  defaultSlots: IDefaultSlotBody[];
  options: IWorkshopOptionBody[];
  nonAvailabilityDates?: string[];
  nonAvailabilityDays?: string[];
  // faq?: IFaq[];
  // termsAndConditions?: string;
  isActive?: boolean;
  showOnHomepage?: boolean;
  type?: string;
  includes?: IWorkshopInclude[];
  journeyImage?: string[];
}

/* ---------------- LIST QUERY ---------------- */
export interface IGetAllQuery {
  page?: string;
  limit?: string;
  search?: string;
  categoryId?: string;
  isActive?: string;
  slug?: string;
}
export interface ICreateWorkshopBookingBody {
  workshops: {
    workshopId: string;
    bookingDate: string; // YYYY-MM-DD
    slotId: string;

    items: {
      optionId: string;
      people: number;
    }[];
  }[];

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
}
