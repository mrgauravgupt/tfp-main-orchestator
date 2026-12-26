import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(new URL('../../tfpphotographers/apps/api/package.json', import.meta.url));
const Ajv2020 = require('ajv/dist/2020.js');
export const aiOutboxSchema = JSON.parse(readFileSync(new URL('../../contracts/ai-outbox.schema.json', import.meta.url), 'utf8'));
export const compileAiOutboxValidator = (schema = aiOutboxSchema) => new Ajv2020({ strict: false }).compile(schema);

/** Negative mutations are shared by the CLI and producer tests, not a vocabulary-only gate. */
export function invalidAiOutboxEnvelopes() {
  const request = { imageKey: 'private/fixture.jpg', userId: 'u', uploadId: 'up', sourceType: 'UPLOAD_PORTFOLIO' };
  const image = { jobType: 'IMAGE_RESULT', requestId: 'request', request };
  const event = payload => ({ eventName: 'apply_ai_moderation_result', payload });
  const translation = { jobType: 'ENTITY_TRANSLATION', entityType: 'EVENT', entityId: 'e',
    revision: 1, sourceLocale: 'en_US', targetLocales: ['hi_IN'] };
  const translated = { field: 'title', targetLocale: 'hi_IN', translatedText: 'text', model: 'fixture' };
  return [
    ...[{ sourceLocale: ' ' }, { targetLocales: ['en_US/invalid'] }].map(change =>
      ({ eventName: 'process_translation', payload: { ...translation, ...change } })),
    ...[{ model: ' ' }, { targetLocale: 'invalid locale' }].map(change => ({
      eventName: 'apply_ai_translation_result',
      payload: { jobType: 'ENTITY_TRANSLATION_RESULT', requestId: 't', request: translation,
        translations: [{ ...translated, ...change }] },
    })),
    event({ jobType: 'ENTITY_RESULT', requestId: 'request', request: { jobType: 'ENTITY', sourceEntityType: 'USER', sourceEntityId: 'u', userId: 'u' },
      textResults: [{ sourceType: 'USER_BIO', field: ' ', reasons: [] }] }),
    event({ ...image, imageDecisionReceipt: { moderationId: 'm' } }),
    event({ ...image, imageDecisionReceipt: { moderationId: 'm', resultId: '', extra: true } }),
    event({ ...image, jobType: 'ENTITY_RESULT', textResults: [] }),
    event({ ...image, request: { ...request, sourceType: 'UNKNOWN' } }),
    event({ ...image, correlationId: 'line\nbreak' }),
    event({ jobType: 'ENTITY_RESULT', requestId: 'request', request: { jobType: 'ENTITY', sourceEntityType: 'USER', sourceEntityId: 'u', userId: 'u' },
      textResults: [], imageDecisionReceipt: { moderationId: 'm', resultId: 'r' } }),
  ];
}
