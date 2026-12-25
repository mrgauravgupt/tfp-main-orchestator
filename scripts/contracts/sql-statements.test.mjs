import assert from 'node:assert/strict';
import test from 'node:test';
import { splitSqlStatements } from './sql-statements.mjs';
import { schemaFor } from './worker-test-schema.mjs';

test('SQL boundaries preserve quoted values, comments, escaped quotes and procedural bodies', () => {
  const sql = `-- header;
CREATE TABLE event_outbox (id text, value text DEFAULT 'a;--/*''b');
/* nested /* inner; */ end */
DO $body$ BEGIN RAISE NOTICE 'ON event_outbox;'; END; $body$;
CREATE INDEX "semi;colon" ON event_outbox(id);
SELECT E'escaped\\\';still quoted';`;
  const parts = splitSqlStatements(sql);
  assert.equal(parts.length, 4);
  assert.match(parts[0], /DEFAULT 'a;--\/\*''b'/);
  assert.match(parts[1], /END; \$body\$$/);
  assert.match(parts[2], /"semi;colon"/);
  const selected = schemaFor(['event_outbox'], parts);
  assert.match(selected, /DEFAULT 'a;--\/\*''b'/);
  assert.match(selected, /CREATE INDEX "semi;colon"/);
  assert.doesNotMatch(selected, /DO \$body|RAISE|SELECT E/);
});

test('malformed SQL fails closed instead of emitting a partial worker schema', () => {
  for (const sql of ["SELECT 'unfinished", 'DO $$ begin;', '/* unfinished']) {
    assert.throws(() => splitSqlStatements(sql), /Unterminated SQL/);
  }
});

test('schema selection and FK removal never interpret SQL string values as identifiers', () => {
  const statements = splitSqlStatements(`CREATE TABLE event_outbox (id text DEFAULT 'REFERENCES other(id);', foreign_id text REFERENCES other(id));
CREATE INDEX ignored_idx ON other ((concat(' ON event_outbox', id)));`);
  const selected = schemaFor(['event_outbox'], statements);
  assert.match(selected, /DEFAULT 'REFERENCES other\(id\);'/);
  assert.doesNotMatch(selected, /foreign_id text REFERENCES|ignored_idx/);
});
