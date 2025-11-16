import { Router } from 'express';
import { invoiceSchema } from '../types/invoice';
import { FiscalizationClient } from '../services/fiscalizationClient';

const router = Router();
const fiscalizationClient = new FiscalizationClient();

router.post('/', async (req, res) => {
  const parseResult = invoiceSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ errors: parseResult.error.flatten() });
  }

  try {
    const result = await fiscalizationClient.submitInvoice(parseResult.data);
    res.status(202).json(result);
  } catch (error) {
    console.error('Failed to submit invoice', error);
    res.status(502).json({ message: 'Failed to reach fiscalization service' });
  }
});

export default router;
