import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function applicationOutboxRequests() {
  const output = execFileSync('bash', [
    'tfpphotographers/scripts/run-node20.sh', '--import', './tfpphotographers/apps/api/node_modules/tsx/dist/loader.mjs',
    '--input-type=module', '-e', `
      import { buildImageModerationOutboxEvent, buildEntityModerationOutboxEvent }
        from './tfpphotographers/apps/api/src/modules/moderation/application/image-moderation-jobs.ts';
      import { buildEntityTranslationOutboxEvent }
        from './tfpphotographers/apps/api/src/modules/translation/application/entity-translation-job.ts';
      import { MODERATION_IMAGE_SOURCE_TYPES, MODERATION_ENTITY_TYPES }
        from './tfpphotographers/packages/config/src/moderation-policy.ts';
      const correlationId = 'review-request:123';
      console.log(JSON.stringify([
        ...MODERATION_IMAGE_SOURCE_TYPES.map(sourceType => buildImageModerationOutboxEvent({
          imageKey:'private/fixture.jpg',userId:'u',uploadId:'up',sourceType,correlationId,
          ...(sourceType === 'REPORT_RECHECK' ? {sourceEntityType:'MESSAGE', sourceEntityId:'entity'} : {}),
        })),
        ...MODERATION_ENTITY_TYPES.map(sourceEntityType =>
          buildEntityModerationOutboxEvent({jobType:'ENTITY',sourceEntityType,sourceEntityId:'entity',userId:'u',revisionCount:1,correlationId})),
        ...['OPPORTUNITY','EVENT','CONTEST'].map(entityType => buildEntityTranslationOutboxEvent({
          entityType,entityId:'entity',revision:1,sourceLocale:'en_US',targetLocales:['hi_IN'],tier:'primary',correlationId,
        })),
      ]));
    `,
  ], { cwd: fileURLToPath(new URL('../../', import.meta.url)), encoding: 'utf8', timeout: 30000 });
  return JSON.parse(output.trim());
}

/** Bound to actual complete_* methods by the gateway repository's unit test. */
export function pythonOutboxResults() {
  return JSON.parse(readFileSync(new URL('../../tfp-ai-interface/tests/fixtures/outbox-envelopes.json', import.meta.url), 'utf8'));
}
