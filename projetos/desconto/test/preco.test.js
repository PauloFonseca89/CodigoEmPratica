import test from 'node:test';
import assert from 'node:assert/strict';
import {totalFinal} from '../src/preco.js';
test('compra acima do limite',()=>assert.equal(totalFinal(20000),18000));
test('compra abaixo do limite',()=>assert.equal(totalFinal(9999),9999));
// Acrescenta um teste que reproduza o ticket ANTES de corrigir a implementação.
// Acrescenta também arredondamento, total negativo e zero.
