import test from 'node:test'; import assert from 'node:assert/strict';
import {checkPassword} from '../src/index.js';
test('common password is weak',()=>{const r=checkPassword('password');assert.equal(r.level,'太弱');assert.ok(r.suggestions.length>0);});
test('long mixed password is strong',()=>{const r=checkPassword('Tr0ub4dor&3xtra-Long!');assert.ok(r.score>=80);assert.equal(r.level,'非常強');});
test('suggestions in Chinese',()=>{const r=checkPassword('abc');assert.ok(r.suggestions.some(s=>s.includes('長度')));});
test('empty input',()=>assert.equal(checkPassword('').score,0));
test('entropy grows with length',()=>assert.ok(checkPassword('aB3!aB3!aB3!').entropyBits>checkPassword('aB3!').entropyBits));
