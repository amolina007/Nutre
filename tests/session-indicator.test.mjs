import test from 'node:test';
import assert from 'node:assert/strict';
import {sessionPresentation} from '../public/session-indicator.js';

test('a session has a matching accessible action and a non-color signal',()=>{
 assert.match(sessionPresentation('on').label,/sesión iniciada/);
 assert.equal(sessionPresentation('on').symbol,'✓');
 assert.match(sessionPresentation('off').label,/Iniciar sesión/);
 assert.equal(sessionPresentation('off').symbol,'−');
});
test('offline and unresolved sessions never display the connected indicator',()=>{
 assert.equal(sessionPresentation('on',false).state,'offline');
 assert.match(sessionPresentation('on',false).label,/Sin conexión/);
 for(const pending of ['loading','cargando',undefined])assert.equal(sessionPresentation(pending).state,'loading');
 assert.equal(sessionPresentation('error').state,'error');
});
