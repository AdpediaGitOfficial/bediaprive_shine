import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import {
  createWorkshopUseCase,
  deleteWorkshopByIdUseCase,
  getAllWorkshopsUseCase,
  getWorkshopByIdUseCase,
  updateWorkshopByIdUseCase,
  getAllWorkshopsForAdminUseCase,
  getDashboardCountsUseCase,
  getWorkshopBySlugUseCase,
  getHomepageWorkshopsUseCase,
  getWorkshopsByCategoryUseCase,
  checkWorkshopAvailabilityUseCase,
  createWorkshopBookingUseCase,
} from '../useCases/workshopUseCase';
import { IWorkshopBody } from '../../types/workshopTypes';
import { stripe } from '../../config/stripe';
import {
  updateOrderPaymentStatus,
  updateBookingsPaymentStatusByOrder,
} from '../repos/workshopRepo';

export const getAllWorkshops = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const workshops = await getAllWorkshopsUseCase(req.query);
  res.status(200).json({
    success: true,
    message: 'Fetched All Workshops successfully',
    result: workshops,
  });
});

export const getHomepageWorkshops = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const data = await getHomepageWorkshopsUseCase();

    res.status(200).json({
      success: true,
      message: 'Homepage workshops fetched successfully',
      result: data,
    });
  },
);

export const getWorkshopsByCategory = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const data = await getWorkshopsByCategoryUseCase(req.query);
    res.status(200).json({
      success: true,
      message: 'Homepage workshops fetched successfully',
      result: data,
    });
  },
);

export const getAllWorkshopsForAdmin = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const workshops = await getAllWorkshopsForAdminUseCase(req.query);
    res.status(200).json({
      success: true,
      message: 'Fetched All Workshops successfully',
      result: workshops,
    });
  },
);
export const createWorkshop = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const data = req.body as IWorkshopBody;
  await createWorkshopUseCase(data);
  res.status(200).json({
    success: true,
    message: 'Created Workshop successfully',
    result: true,
  });
});
export const updateWorkshopById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const data = req.body as IWorkshopBody;
    await updateWorkshopByIdUseCase(id, data);
    res.status(200).json({
      success: true,
      message: 'Updated Workshop successfully',
      result: true,
    });
  },
);

export const deleteWorkshopById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    await deleteWorkshopByIdUseCase(id);
    res.status(200).json({
      success: true,
      message: 'Deleted Workshop successfully',
      result: true,
    });
  },
);
export const getWorkshopById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const workshop = await getWorkshopByIdUseCase({ _id: id });
  res.status(200).json({
    success: true,
    message: 'Fetched Workshop successfully',
    result: workshop,
  });
});

export const getWorkshopBySlug = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { slug } = req.params;
    const workshop = await getWorkshopBySlugUseCase({ slug: slug });
    res.status(200).json({
      success: true,
      message: 'Fetched Workshop successfully',
      result: workshop,
    });
  },
);

export const getDashboardCounts = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const counts = await getDashboardCountsUseCase();

    res.status(200).json({
      success: true,
      message: 'Fetched dashboard counts successfully',
      result: counts,
    });
  },
);

export const checkWorkshopAvailability = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { workshopId, bookingDate, slotId, guests } = req.body;

    const result = await checkWorkshopAvailabilityUseCase({
      workshopId,
      bookingDate,
      slotId,
      guests,
    });

    res.status(200).json({
      success: true,
      message: 'Workshop availability checked successfully',
      result,
    });
  },
);

export const createWorkshopBooking = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const data = req.body;
    const result = await createWorkshopBookingUseCase(data);
    res.status(200).json({
      success: true,
      checkoutUrl: result.checkoutUrl,
    });
  },
);

export const stripeWebhookController = async (req: Request, res: Response) => {
  try {
    const sig = req.headers['stripe-signature'];

    if (!sig) {
      return res.status(400).send('Missing Stripe signature');
    }

    const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET!);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;

      const orderId = session.metadata?.orderId;

      if (!orderId) {
        return res.status(400).send('Missing orderId in metadata');
      }

      await updateOrderPaymentStatus(orderId, {
        paymentStatus: 'paid',
        paymentId: session.payment_intent,
      });

      await updateBookingsPaymentStatusByOrder(orderId, 'paid');
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error('Stripe webhook error:', error.message);
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
};
