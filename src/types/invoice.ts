import { z } from 'zod';

export const invoiceSchema = z.object({
  issuer: z.object({
    name: z.string().min(1),
    taxId: z.string().min(1),
    address: z.string().min(1),
  }),
  buyer: z.object({
    name: z.string().min(1),
    taxId: z.string().min(1),
    address: z.string().min(1),
  }),
  items: z
    .array(
      z.object({
        description: z.string().min(1),
        quantity: z.number().positive(),
        unitPrice: z.number().nonnegative(),
        vatRate: z.number().min(0),
      })
    )
    .min(1),
  currency: z.string().length(3),
  issueDate: z.string().min(1),
  paymentMethod: z.string().min(1),
  referenceNumber: z.string().min(1),
});

export type Invoice = z.infer<typeof invoiceSchema>;
