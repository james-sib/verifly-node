# Verifly Node.js SDK

Official Node.js client for the [Verifly](https://verifly.email) email verification API. Zero dependencies, TypeScript types included.

## Installation

```bash
npm install verifly
```

## Quick Start

```javascript
const { Verifly } = require('verifly');

const client = new Verifly('vf_your_api_key');

// Verify a single email
const result = await client.verify('user@example.com');
console.log(result.result); // ok, invalid, disposable, catch_all, unknown
```

## ESM / TypeScript

```typescript
import { Verifly } from 'verifly';

const client = new Verifly('vf_your_api_key');
const result = await client.verify('user@example.com');
```

## Usage

### Single Verification

```javascript
const result = await client.verify('john@company.com');

if (result.result === 'ok') {
  console.log('Valid email!');
} else if (result.result === 'invalid') {
  console.log("Bad email, don't send");
} else if (result.disposable) {
  console.log('Disposable email detected');
}
```

### Batch Verification (up to 100)

```javascript
const results = await client.verifyBatch([
  'alice@company.com',
  'bob@startup.io',
  'fake@mailinator.com',
]);

for (const r of results.results) {
  console.log(`${r.email}: ${r.result}`);
}
```

### Bulk Verification (up to 1M, async)

```javascript
// Start the job
const job = await client.verifyBulk(bigEmailList);

// Poll for completion
let status;
do {
  await new Promise(r => setTimeout(r, 10000));
  status = await client.jobStatus(job.job_id);
  console.log(`Progress: ${status.progress}%`);
} while (status.status !== 'completed');

// Get results
const results = await client.jobResults(job.job_id);
```

### Check Credits

```javascript
const balance = await client.credits();
console.log(`Remaining: ${balance.remaining}`);
```

## Error Handling

```javascript
const { Verifly, VeriflyError } = require('verifly');

try {
  const result = await client.verify('test@example.com');
} catch (err) {
  if (err instanceof VeriflyError) {
    console.log(`API error: ${err.message} (HTTP ${err.statusCode})`);
  }
}
```

## Pricing

| Plan | Credits | Price |
|------|---------|-------|
| Starter | 5,000 | $10 |
| Pro | 25,000 | $40 |
| Business | 100,000 | $120 |

No monthly fees. Credits never expire.

## Links

- [Verifly](https://verifly.email)
- [API Documentation](https://verifly.email/docs)
- [Python SDK](https://github.com/james-sib/verifly-python)

## License

MIT
