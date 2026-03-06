export class VeriflyError extends Error {
  statusCode?: number;
  constructor(message: string, statusCode?: number);
}

export interface VerifyResult {
  success: boolean;
  email: string;
  result: 'ok' | 'catch_all' | 'unknown' | 'invalid' | 'disposable';
  quality_score: number;
  free_email: boolean;
  disposable: boolean;
  did_you_mean: string | null;
  credits: { used: number; remaining: number };
}

export interface BatchResult {
  success: boolean;
  results: VerifyResult[];
  credits: { used: number; remaining: number };
}

export interface BulkJob {
  job_id: string;
  status: string;
  check_status_url: string;
  results_url: string;
}

export interface JobStatus {
  job_id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  total_emails: number;
  processed: number;
  summary?: Record<string, number>;
}

export interface Credits {
  remaining: number;
}

export interface VeriflyOptions {
  baseUrl?: string;
}

export class Verifly {
  constructor(apiKey: string, options?: VeriflyOptions);
  verify(email: string): Promise<VerifyResult>;
  verifyBatch(emails: string[]): Promise<BatchResult>;
  verifyBulk(emails: string[]): Promise<BulkJob>;
  jobStatus(jobId: string): Promise<JobStatus>;
  jobResults(jobId: string): Promise<any>;
  jobs(): Promise<any>;
  credits(): Promise<Credits>;
  clean(emails: string[]): Promise<any>;
}
