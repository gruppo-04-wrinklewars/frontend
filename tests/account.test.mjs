import test from 'node:test'
import assert from 'node:assert/strict'
import { adaptUser, validatePassword, returnPath } from '../src/shared/services/api.js'
test('Account field mapping uses server identity',()=>{const u=adaptUser({id:42,name:'Ada',surname:'Rossi',displayName:'NonnaAda',credits:15});assert.equal(u.firstName,'Ada');assert.equal(u.nickname,'NonnaAda');assert.equal(u.credits,15);assert.equal(adaptUser(null),null)})
test('BCrypt limits',()=>{assert.equal(validatePassword('short'),false);assert.equal(validatePassword('A'.repeat(72)),true);assert.equal(validatePassword('é'.repeat(37)),false)})
test('Internal return path',()=>{assert.equal(returnPath('/partita/42'),'/partita/42');assert.equal(returnPath('//evil.example'),'/dashboard');assert.equal(returnPath('https://evil.example'),'/dashboard')})
