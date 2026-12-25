import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../../', import.meta.url));
const vectors = JSON.parse(readFileSync(new URL('../../contracts/raw-policy-vectors.json', import.meta.url), 'utf8'));
test('TypeScript and Python evaluate the same golden policy grammar and reject unsupported configuration', () => {
  const ts = JSON.parse(execFileSync('bash', ['tfpphotographers/scripts/run-node20.sh', '--import',
    './tfpphotographers/apps/api/node_modules/tsx/dist/loader.mjs', '--input-type=module', '-e', `
    import { readFileSync } from 'node:fs';
    import { compileRawPolicyYaml } from './tfpphotographers/packages/moderation/src/raw-policy/yaml.ts';
    import { evaluateCompiledRawPolicy } from './tfpphotographers/packages/moderation/src/raw-policy/evaluator.ts';
    const vectors = JSON.parse(readFileSync(0, 'utf8'));
    console.log(JSON.stringify(vectors.map(vector => { try {
      const result = evaluateCompiledRawPolicy(compileRawPolicyYaml(JSON.stringify(vector.policy)), {rawEnvelope: vector.input});
      return {outcome: result.outcome, matched: result.match?.ruleId ?? null};
    } catch { return {error:true}; } })));
  `], { cwd: root, input: JSON.stringify(vectors), encoding: 'utf8', timeout: 30000 }));
  const python = JSON.parse(execFileSync('python3', ['-B', '-c', `
import sys, json
sys.path.insert(0, 'tfp-moderation-service/src')
from tfp_moderation_service.moderation_policy import RawEnvelopePolicyEvaluator
results = []
for vector in json.load(sys.stdin):
    try:
        result = RawEnvelopePolicyEvaluator(vector['policy']).evaluate(vector['input'])
        results.append({'outcome':result.outcome, 'matched':result.matched_leaf})
    except ValueError:
        results.append({'error':True})
print(json.dumps(results))
  `], { cwd: root, input: JSON.stringify(vectors), encoding: 'utf8', timeout: 30000 }));
  for (const [index, vector] of vectors.entries()) {
    const expected = vector.error ? { error: true } : { outcome: vector.outcome, matched: vector.matched };
    assert.deepEqual(ts[index], expected, `TypeScript: ${vector.name}`);
    assert.deepEqual(python[index], expected, `Python: ${vector.name}`);
  }
});
