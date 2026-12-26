import {
  createWorkshop,
  deleteWorkshopById,
  fetchAllWorkshops,
  fetchWorkshopById,
  getWorkshopsCount,
  updateWorkshopById,
  fetchAllWorkshopsForAdmin,
  fetchWorkshopBySlug,
  fetchHomepageWorkshops,
  fetchWorkshopsByCategory,
  fetchWorkshopAvailability,
  getSlotBookedCount,
  createWorkshopBookingRepo,
  getWorkshopByIdRepo,
  createWorkshopOrderRepo,
} from '../repos/workshopRepo';
import { IWorkshopBody, IWorkshopModel, IGetAllQuery } from '../../types/workshopTypes';
import { ObjectID } from '../../utils/objectIdParser';
import AppError from '../../common/appError';
import { HttpStatus } from '../../common/httpStatus';
import { getCareersCount } from '../../careers/repos/careerRepo';
import { getJobApplicationsCount } from '../../careers/repos/jobApplicationRepo';
import { fetchCategoryBySlug, getCategoriesCount } from '../../category/repos/categoryRepo';
import { stripe } from '../../config/stripe';

export const getAllWorkshopsUseCase = async (queryParams: IGetAllQuery): Promise<any> => {
  const { page = '1', search, categoryId } = queryParams;
  const { limit = '10' } = queryParams;
  const query: any = { isDeleted: false };
  if (search && search.length > 0) {
    query['$or'] = [{ title: { $regex: search, $options: 'i' } }];
  }
  if (categoryId) {
    query.categoryId = categoryId;
  }
  const totalCount = await getWorkshopsCount(query);
  if (!totalCount) return { totalCount: 0, workshops: [] };
  const skip = (parseInt(page) - 1) * parseInt(limit);
  const workshops = await fetchAllWorkshops(query, skip, parseInt(limit));
  return { totalCount, workshops };
};
export const getHomepageWorkshopsUseCase = async () => {
  return await fetchHomepageWorkshops();
};

export const getWorkshopsByCategoryUseCase = async (queryParams: IGetAllQuery): Promise<any> => {
  const { page = '1', search, slug } = queryParams;
  const { limit = '10' } = queryParams;

  if (!slug) {
    return { totalCount: 0, workshops: [] };
  }

  // find category first
  const category = await fetchCategoryBySlug(slug);
  if (!category) {
    return { totalCount: 0, workshops: [] };
  }

  const query: any = {
    categoryId: category._id,
    isDeleted: false,
    isActive: true,
  };

  if (search && search.length > 0) {
    query['$or'] = [{ title: { $regex: search, $options: 'i' } }];
  }

  const totalCount = await getWorkshopsCount(query);

  if (!totalCount) {
    return { totalCount: 0, category, workshops: [] };
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const workshops = await fetchWorkshopsByCategory(query, skip, parseInt(limit));

  return { totalCount, category, workshops };
};

export const getAllWorkshopsForAdminUseCase = async (queryParams: IGetAllQuery): Promise<any> => {
  const { page = '1', search } = queryParams;
  const { limit = '10' } = queryParams;
  const query: any = { isDeleted: false };
  if (search && search.length > 0) {
    query['$or'] = [{ title: { $regex: search, $options: 'i' } }]; // Case-insensitive search
  }

  const totalCount = await getWorkshopsCount(query);
  if (!totalCount) return { totalCount: 0, workshops: [] };

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const workshops = await fetchAllWorkshopsForAdmin(query, skip, parseInt(limit));
  return { totalCount, workshops };
};

export const createWorkshopUseCase = async (data: IWorkshopBody): Promise<boolean> => {
  // check for  unique value duplications
  const workshop = await createWorkshop(data);
  if (!workshop) {
    throw new AppError('Couldn\'t Create new Workshop. Try again', HttpStatus.BAD_REQUEST);
  }
  return true;
};

export const updateWorkshopByIdUseCase = async (
  id: string,
  data: IWorkshopBody,
): Promise<IWorkshopModel> => {
  if (ObjectID(id)) {
    // const existingWorkshop = await fetchWorkshopById(id);
    // check for  unique value updations

    const workshop = await updateWorkshopById(id, data);
    if (!workshop) throw new AppError('Couldn\'t update Workshop', HttpStatus.NOT_FOUND);
    return workshop;
  }
  throw new AppError('No Workshop Found', HttpStatus.NOT_FOUND);
};
export const deleteWorkshopByIdUseCase = async (id: string): Promise<boolean> => {
  if (ObjectID(id)) {
    const workshop = await deleteWorkshopById(id);
    // check for  unique value updations
    if (workshop) return true;
  }
  throw new AppError('No Workshop Found', HttpStatus.NOT_FOUND);
};

export const getWorkshopByIdUseCase = async (query: { _id: string }): Promise<IWorkshopModel> => {
  if (ObjectID(query._id)) {
    const workshop = await fetchWorkshopById(query._id);
    if (workshop) return workshop;
  }
  throw new AppError('No Workshop Found', HttpStatus.NOT_FOUND);
};

export const getWorkshopBySlugUseCase = async (query: {
  slug: string;
}): Promise<IWorkshopModel> => {
  if (query.slug) {
    const workshop = await fetchWorkshopBySlug(query.slug);
    if (workshop) return workshop;
  }
  throw new AppError('No Workshop Found', HttpStatus.NOT_FOUND);
};

export const getDashboardCountsUseCase = async (): Promise<any> => {
  const query: any = { isDeleted: false };
  const [categoryCount, workshopCount, careerCount, jobApplicationCount] = await Promise.all([
    getCategoriesCount(query),
    getWorkshopsCount(query),
    getCareersCount(query),
    getJobApplicationsCount(query),
  ]);

  return {
    categories: categoryCount,
    workshops: workshopCount,
    careers: careerCount,
    jobApplications: jobApplicationCount,
  };
};

export const checkWorkshopAvailabilityUseCase = async (data: {
  workshopId: string;
  bookingDate: string;
  slotId: string;
  guests: number;
}) => {
  const { workshopId, bookingDate, slotId, guests } = data;

  if (!ObjectID(workshopId)) {
    throw new AppError('Invalid Workshop Id', HttpStatus.BAD_REQUEST);
  }

  if (!ObjectID(slotId)) {
    throw new AppError('Invalid Slot Id', HttpStatus.BAD_REQUEST);
  }

  if (!bookingDate || !guests) {
    throw new AppError('Required fields missing', HttpStatus.BAD_REQUEST);
  }

  const result = await fetchWorkshopAvailability({
    workshopId,
    bookingDate,
    slotId,
    guests,
  });

  if (result) return result;

  throw new AppError('Unable to check availability', HttpStatus.BAD_REQUEST);
};

export const createWorkshopBookingUseCase = async (data: any): Promise<{ checkoutUrl: string }> => {
  // const session = await mongoose.startSession();
  // session.startTransaction();

  //try {
  const orderNumber = `ORD-${Date.now()}`;

  let orderSubtotal = 0;
  let orderTaxAmount = 0;
  let orderGrandTotal = 0;

  const orderItems: any[] = [];

  /* ============================================= */
  /* 🔁 LOOP MULTIPLE WORKSHOPS                    */
  /* ============================================= */

  for (const workshopInput of data.workshops) {
    const workshop = await getWorkshopByIdRepo(workshopInput.workshopId);

    if (!workshop) {
      throw new AppError('Workshop not found', HttpStatus.NOT_FOUND);
    }

    const slot = workshop.defaultSlots.find((s: any) => s._id.equals(workshopInput.slotId));

    if (!slot) {
      throw new AppError('Selected slot not found', HttpStatus.BAD_REQUEST);
    }

    const totalRequestedPeople = workshopInput.items.reduce(
      (sum: number, item: any) => sum + item.people,
      0,
    );

    const bookedCount = await getSlotBookedCount(
      workshopInput.workshopId,
      workshopInput.bookingDate,
      workshopInput.slotId,
    );

    if (bookedCount + totalRequestedPeople > slot.capacity) {
      throw new AppError('Slot capacity exceeded', HttpStatus.BAD_REQUEST);
    }

    let totalAmount = 0;
    const validatedItems: any[] = [];

    for (const item of workshopInput.items) {
      const option = workshop.options.find((o: any) => o._id.equals(item.optionId));

      if (!option) {
        throw new AppError('Invalid option selected', HttpStatus.BAD_REQUEST);
      }

      const subtotal = option.price * item.people;
      totalAmount += subtotal;

      validatedItems.push({
        optionId: option._id,
        optionTitle: option.title,
        price: option.price,
        people: item.people,
        subtotal,
      });
    }

    const bookingNumber = `WB-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const taxPercent = 5;
    const taxAmount = (totalAmount * taxPercent) / 100;
    const grandTotal = totalAmount + taxAmount;

    const booking = await createWorkshopBookingRepo(
      {
        workshopId: workshop._id,
        bookingNumber,
        bookingDate: workshopInput.bookingDate,
        slotId: workshopInput.slotId,
        items: validatedItems,
        totalPeople: totalRequestedPeople,
        totalAmount,
        taxPercent,
        taxAmount,
        grandTotal,
        currency: 'AED',
        customer: data.customer,
        bookingStatus: 'pending',
        paymentStatus: 'pending',
        userId: data.userId,
      },
      //  session,
    );

    orderSubtotal += totalAmount;
    orderTaxAmount += taxAmount;
    orderGrandTotal += grandTotal;

    orderItems.push({
      bookingId: booking._id,
      workshopId: workshop._id,
      bookingDate: workshopInput.bookingDate,
      slotId: workshopInput.slotId,
      totalAmount: grandTotal,
    });
  }

  /* ============================================= */
  /* 🧾 CREATE SINGLE ORDER                        */
  /* ============================================= */

  const order = await createWorkshopOrderRepo(
    {
      orderNumber,
      userId: data.userId,
      items: orderItems,
      subtotal: orderSubtotal,
      taxPercent: 5,
      taxAmount: orderTaxAmount,
      grandTotal: orderGrandTotal,
      currency: 'AED',
      paymentStatus: 'pending',
      isDeleted: false,
    },
    //  session,
  );

  if (!order) {
    throw new AppError('Order creation failed.', HttpStatus.BAD_REQUEST);
  }

  const stripeSession = await createOrderPaymentSessionUseCase(order);

  if (!stripeSession.url) {
    throw new AppError('Stripe session URL not generated', HttpStatus.BAD_REQUEST);
  }

  return {
    checkoutUrl: stripeSession.url,
  };
  //front end
  //const res = await axios.post('/api/workshop-booking', payload);

  //window.location.href = res.data.checkoutUrl;

  //await session.commitTransaction();
  //session.endSession();

  // return true;
  //  } catch (error) {
  // await session.abortTransaction();
  // session.endSession();
  // throw error;
  //}
};

export const createOrderPaymentSessionUseCase = async (order: any) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',

    line_items: [
      {
        price_data: {
          currency: order.currency.toLowerCase(),
          product_data: {
            name: `Workshop Order ${order.orderNumber}`,
          },
          unit_amount: Math.round(order.grandTotal * 100), // Stripe uses cents
        },
        quantity: 1,
      },
    ],

    metadata: {
      orderId: order._id.toString(),
    },

    success_url: `${process.env.FRONTEND_URL}/payment-success`,
    cancel_url: `${process.env.FRONTEND_URL}/payment-failed`,
  });

  return session;
};
