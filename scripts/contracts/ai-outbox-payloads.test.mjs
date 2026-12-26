import assert from 'node:assert/strict';
import test from 'node:test';
import { applicationOutboxRequests, pythonOutboxResults } from './ai-outbox-producers.mjs';
import { aiOutboxSchema, compileAiOutboxValidator, invalidAiOutboxEnvelopes } from './ai-outbox-validator.mjs';

const validate = compileAiOutboxValidator();

test('actual application producers and correlated result envelopes satisfy the wire schema', () => {
  const requests = applicationOutboxRequests();
  const { imageModerationRequest, entityModerationRequest, translationRequest } = aiOutboxSchema.$defs;
  for (const [key, definition] of [
    ['sourceType', imageModerationRequest],
    ['sourceEntityType', entityModerationRequest],
    ['entityType', translationRequest],
  ]) {
    const covered = requests.filter(({ payload }) => definition.properties.jobType?.const === payload.jobType)
      .map(({ payload }) => payload[key]);
    assert.deepEqual(new Set(covered), new Set(definition.properties[key].enum));
  }
  for (const request of requests) {
    assert.equal(validate(request), true, JSON.stringify(validate.errors));
    assert.equal(validate({ ...request, payload: { ...request.payload, unexpected: true } }), false);
    const isTranslation = request.eventName === 'process_translation';
    const result = {
      eventName: isTranslation ? 'apply_ai_translation_result' : 'apply_ai_moderation_result',
      payload: {
        jobType: isTranslation ? 'ENTITY_TRANSLATION_RESULT' : request.payload.imageKey ? 'IMAGE_RESULT' : 'ENTITY_RESULT',
        requestId: 'outbox-job-123',
        correlationId: request.payload.correlationId,
        request: request.payload,
        ...(isTranslation ? { translations: [] } : request.payload.jobType === 'ENTITY' ? { textResults: [] } : {}),
      },
    };
    assert.equal(validate(result), true, JSON.stringify(validate.errors));
    for (const invalid of [{ privateContent: 'must-not-be-an-id' }, 'x'.repeat(129), 'line\nbreak']) {
      assert.equal(validate({ ...result, payload: { ...result.payload, correlationId: invalid } }), false);
    }
    delete result.payload.correlationId;
    delete result.payload.request.correlationId;
    assert.equal(validate(result), true, 'old rows without correlation remain compatible');
    delete result.payload.requestId;
    assert.equal(validate(result), false, 'required job identity cannot be omitted');
  }
});

test('image receipts, result discriminators and actual Python producer fixtures share structural validation', () => {
  for (const result of pythonOutboxResults()) assert.equal(validate(result), true, JSON.stringify(validate.errors));
  const image = pythonOutboxResults().find(result => result.payload.jobType === 'IMAGE_RESULT');
  assert.equal(validate({ ...image, payload: { ...image.payload, imageDecisionReceipt: { moderationId: 'm', resultId: 'r' } } }), true);
  for (const invalid of invalidAiOutboxEnvelopes()) assert.equal(validate(invalid), false);
});
