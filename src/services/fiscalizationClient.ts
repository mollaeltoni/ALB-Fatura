import axios, { AxiosInstance } from 'axios';
import { env } from '../config/env';
import { Invoice } from '../types/invoice';

type SubmissionResult = {
  fiscalizationId: string;
  status: 'accepted' | 'pending' | 'rejected';
  rawResponse: unknown;
};

export class FiscalizationClient {
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      baseURL: env.dataserviceBaseUrl,
      headers: {
        Authorization: `Bearer ${env.dataserviceToken}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });
  }

  async submitInvoice(invoice: Invoice): Promise<SubmissionResult> {
    // TODO: Map invoice to the exact DataService schema, apply signing, and include QR generation.
    const response = await this.http.post('/invoices', invoice);

    return {
      fiscalizationId: response.data?.id ?? 'pending-id',
      status: response.data?.status ?? 'pending',
      rawResponse: response.data,
    };
  }
}
