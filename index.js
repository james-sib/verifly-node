/**
 * Verifly - Email Verification API SDK
 * https://verifly.email
 */

class VeriflyError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'VeriflyError';
    this.statusCode = statusCode;
  }
}

class Verifly {
  /**
   * Create a Verifly client.
   * @param {string} apiKey - Your Verifly API key (starts with vf_)
   * @param {object} [options]
   * @param {string} [options.baseUrl] - API base URL (default: https://verifly.email/api/v1)
   */
  constructor(apiKey, options = {}) {
    if (!apiKey) throw new VeriflyError('API key is required');
    this.apiKey = apiKey;
    this.baseUrl = (options.baseUrl || 'https://verifly.email/api/v1').replace(/\/$/, '');
  }

  async _request(method, path, body) {
    const url = `${this.baseUrl}${path}`;
    const opts = {
      method,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    };
    if (body) opts.body = JSON.stringify(body);

    const response = await fetch(url, opts);
    const data = await response.json();

    if (!response.ok || data.success === false) {
      throw new VeriflyError(data.error || `HTTP ${response.status}`, response.status);
    }
    return data;
  }

  /**
   * Verify a single email address.
   * @param {string} email
   * @returns {Promise<object>} { email, result, quality_score, free_email, disposable, credits }
   */
  async verify(email) {
    return this._request('GET', `/verify?email=${encodeURIComponent(email)}`);
  }

  /**
   * Verify up to 100 emails in one request.
   * @param {string[]} emails - Array of email addresses (max 100)
   * @returns {Promise<object>} { success, results, credits }
   */
  async verifyBatch(emails) {
    if (emails.length > 100) throw new VeriflyError('Batch limit is 100 emails');
    return this._request('POST', '/verify/batch', { emails });
  }

  /**
   * Start an async bulk verification job (up to 1M emails).
   * @param {string[]} emails
   * @returns {Promise<object>} { job_id, status, check_status_url }
   */
  async verifyBulk(emails) {
    return this._request('POST', '/verify/bulk', { emails });
  }

  /**
   * Check the status of a bulk job.
   * @param {string} jobId
   * @returns {Promise<object>} { job_id, status, progress, summary }
   */
  async jobStatus(jobId) {
    return this._request('GET', `/jobs/${jobId}`);
  }

  /**
   * Get results of a completed bulk job.
   * @param {string} jobId
   * @returns {Promise<object>}
   */
  async jobResults(jobId) {
    return this._request('GET', `/jobs/${jobId}/results`);
  }

  /**
   * List all bulk verification jobs.
   * @returns {Promise<object>}
   */
  async jobs() {
    return this._request('GET', '/jobs');
  }

  /**
   * Check credit balance.
   * @returns {Promise<object>} { remaining }
   */
  async credits() {
    return this._request('GET', '/credits');
  }

  /**
   * Clean a list of emails (free syntax check).
   * @param {string[]} emails
   * @returns {Promise<object>}
   */
  async clean(emails) {
    return this._request('POST', '/clean', { emails });
  }
}

module.exports = { Verifly, VeriflyError };
