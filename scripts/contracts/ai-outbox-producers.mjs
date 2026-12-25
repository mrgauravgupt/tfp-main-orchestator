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
      const correlationId = 'review-request:123';
      console.log(JSON.stringify([
        buildImageModerationOutboxEvent({imageKey:'private/fixture.jpg',userId:'u',uploadId:'up',sourceType:'UPLOAD_PORTFOLIO',correlationId}),
        ...['OPPORTUNITY','EVENT','CONTEST','USER','QUICK_REQUEST','CONTEST_SUBMISSION','PORTFOLIO_IMAGE'].map(sourceEntityType =>
          buildEntityModerationOutboxEvent({jobType:'ENTITY',sourceEntityType,sourceEntityId:'entity',userId:'u',revisionCount:1,correlationId})),
        buildEntityTranslationOutboxEvent({entityType:'OPPORTUNITY',entityId:'entity',revision:1,sourceLocale:'en_US',targetLocales:['hi_IN'],correlationId}),
      ]));
    `,
  ], { cwd: fileURLToPath(new URL('../../', import.meta.url)), encoding: 'utf8', timeout: 30000 });
  return JSON.parse(output.trim());
}

/** Bound to actual complete_* methods by the gateway repository's unit test. */
export function pythonOutboxResults() {
  return JSON.parse(readFileSync(new URL('../../tfp-ai-interface/tests/fixtures/outbox-envelopes.json', import.meta.url), 'utf8'));
}
