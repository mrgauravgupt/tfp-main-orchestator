import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../../', import.meta.url));
const vectors = JSON.parse(readFileSync(new URL('../../contracts/adapter-semantics.json', import.meta.url), 'utf8'));
test('application and independent adapters preserve database, provider and rendition semantics', () => {
  const output = execFileSync('bash', ['tfpphotographers/scripts/run-node20.sh', '--import',
    './tfpphotographers/apps/api/node_modules/tsx/dist/loader.mjs', '--input-type=module', '-e', `
    import assert from 'node:assert/strict';
    import { readFileSync } from 'node:fs';
    import { databaseTargetUrl, assertSameDatabase } from './tfpphotographers/scripts/env/database-target.mjs';
    import { resolveDatabaseUrl } from './tfp-collage-service/src/databaseTarget.ts';
    import { parseStorageProviderId } from './tfpphotographers/packages/shared/src/provider-ids.ts';
    import { MEDIA_RENDITION_RECIPE_VERSION, MEDIA_RENDITION_RECIPES_BY_KIND, MEDIA_ASSET_POLICIES } from './tfpphotographers/packages/shared/src/media-lifecycle.ts';
    import { COLLAGE_VARIANT_POLICY, RENDITION_RECIPE_CONTRACT, parseRenditionRecipes } from './tfp-collage-service/src/services/imageProcessingWorker.ts';
    import { readConfig } from './tfp-collage-service/src/config.ts';
    import { AI_CONTRACT_VERSIONS } from './tfpphotographers/packages/shared/src/interfaces/job-queue.ts';
    import { MODERATION_IMAGE_SOURCE_TYPES, MODERATION_TEXT_CATEGORIES, MODERATION_TEXT_SOURCE_TYPES, MODERATION_ENTITY_TYPES } from './tfpphotographers/packages/config/src/moderation-policy.ts';
    const vectors = JSON.parse(readFileSync(0, 'utf8'));
    const schema = JSON.parse(readFileSync('contracts/ai-outbox.schema.json', 'utf8')).$defs;
    assert.deepEqual(AI_CONTRACT_VERSIONS, vectors.aiContracts);
    assert.deepEqual(schema.imageModerationRequest.properties.sourceType.enum, MODERATION_IMAGE_SOURCE_TYPES);
    assert.deepEqual(schema.entityModerationRequest.properties.sourceEntityType.enum, MODERATION_ENTITY_TYPES);
    assert.deepEqual(schema.textModerationResult.properties.sourceType.enum, MODERATION_TEXT_SOURCE_TYPES);
    assert.deepEqual(schema.textModerationResult.properties.reasons.items.enum, MODERATION_TEXT_CATEGORIES);
    for (const row of vectors.database) {
      assert.equal(databaseTargetUrl(row.url), row.canonical); assertSameDatabase(row.url, row.same);
      assert.equal(resolveDatabaseUrl({DATABASE_URL:row.url,TFP_DATABASE_URL:row.same}, false), row.same);
    }
    for (const url of vectors.invalidDatabase) {
      assert.throws(() => databaseTargetUrl(url)); assert.throws(() => resolveDatabaseUrl({DATABASE_URL:url}, false));
    }
    for (const row of vectors.storage) {
      process.env.IMAGE_PROCESSING_ENVIRONMENT = 'test'; process.env.IMAGE_PROCESSING_WORKER_ENABLED = 'false';
      process.env.STORAGE_PROVIDER = row.image;
      assert.equal(parseStorageProviderId(row.app) === 'local' ? 'local':'object', row.semantic);
      assert.equal(readConfig().storageProvider === 'local' ? 'local':'object', row.semantic);
    }
    assert.equal(MEDIA_RENDITION_RECIPE_VERSION, vectors.recipeVersion);
    assert.equal(RENDITION_RECIPE_CONTRACT, vectors.recipeVersion);
    assert.deepEqual(COLLAGE_VARIANT_POLICY, vectors.collage);
    assert.deepEqual(MEDIA_ASSET_POLICIES.OPPORTUNITY_COLLAGE.publicVariants, vectors.collage.map(row => row.variant));
    for (const recipes of Object.values(MEDIA_RENDITION_RECIPES_BY_KIND)) {
      assert.deepEqual(parseRenditionRecipes({recipeContractVersion:vectors.recipeVersion,recipes}), recipes);
    }
    assert.throws(() => parseRenditionRecipes({recipeContractVersion:'unknown',recipes:[]}));
    console.log('ok');
  `], { cwd: root, input: JSON.stringify(vectors), encoding: 'utf8', timeout: 30000 });
  assert.equal(output.trim(), 'ok');
  // These dependency-free routing/identity modules can run without loading models or services.
  const python = execFileSync('python3', ['-B', '-c', `
import ast,json,sys
from pathlib import Path
sys.path.insert(0, 'tfp-ai-interface/src')
from tfp_ai_interface.database_target import database_target_url, assert_same_database
from tfp_ai_interface.provider_ids import STORAGE_PROVIDER_IDS
vectors=json.load(sys.stdin)
domain=ast.parse(Path('tfp-ai-interface/src/tfp_ai_interface/domain.py').read_text())
response=next(node for node in domain.body if isinstance(node, ast.ClassDef) and node.name=='ModerationResponse')
version=next(node for node in response.body if isinstance(node,ast.AnnAssign) and node.target.id=='contract_version')
assert ast.literal_eval(version.value) == vectors['aiContracts']['image']
text=ast.parse(Path('tfp-ai-interface/src/tfp_ai_interface/text.py').read_text())
versions=[ast.literal_eval(value) for node in ast.walk(text) if isinstance(node,ast.Dict)
          for key,value in zip(node.keys,node.values) if isinstance(key,ast.Constant) and key.value=='contract_version']
assert versions == [vectors['aiContracts']['text']]
for row in vectors['database']:
    assert database_target_url(row['url']) == row['canonical']
    assert_same_database(row['url'], row['same'])
for url in vectors['invalidDatabase']:
    try: database_target_url(url)
    except ValueError: pass
    else: raise AssertionError('Invalid database admitted')
for row in vectors['storage']:
    assert row['gateway'] in STORAGE_PROVIDER_IDS
    assert ('local' if row['gateway']=='local' else 'object') == row['semantic']
print('ok')
  `], { cwd: root, input: JSON.stringify(vectors), encoding: 'utf8', timeout: 30000 });
  assert.equal(python.trim(), 'ok');
});
