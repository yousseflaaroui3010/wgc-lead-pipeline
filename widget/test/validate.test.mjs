// Validation matrix (form v2). Mirrors the WF-1 intake rules.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateName,
  validateEmail,
  normalizePhone,
  validateZip,
  validateSqft,
  validateBedrooms,
  validateAll,
  validateLeadType,
  LEAD_TYPES,
} from '../src/validate.js';

test('name: single field, 2-120 chars, trimmed', () => {
  assert.equal(validateName('Ada Lovelace'), 'Ada Lovelace');
  assert.equal(validateName('  Jon '), 'Jon');
  assert.equal(validateName('x'.repeat(120)), 'x'.repeat(120));
  assert.equal(validateName('x'.repeat(121)), null);
  assert.equal(validateName(''), null);
  assert.equal(validateName('   '), null);
  assert.equal(validateName(null), null);
});

test('email: RFC-basic, max 254', () => {
  assert.equal(validateEmail('jon@westromgroup.com'), 'jon@westromgroup.com');
  assert.equal(validateEmail('no-at-sign.com'), null);
  assert.equal(validateEmail('a@b'), null);
  const local254 = 'a'.repeat(242) + '@example.com';
  assert.equal(validateEmail(local254), local254);
  assert.equal(validateEmail('a'.repeat(243) + '@example.com'), null);
});

test('phone: US-only E.164 normalization', () => {
  assert.equal(normalizePhone('(817) 445-1108'), '+18174451108');
  assert.equal(normalizePhone('817-445-110'), null);
  assert.equal(normalizePhone('+218174451108'), null);
  assert.equal(normalizePhone('18174451108'), '+18174451108');
  assert.equal(normalizePhone(''), null);
});

test('zip: required, exactly 5 digits', () => {
  assert.equal(validateZip('76052'), '76052');
  assert.equal(validateZip(' 76052 '), '76052');
  assert.equal(validateZip('7605'), null);   // 4 digits
  assert.equal(validateZip('760521'), null);  // 6 digits
  assert.equal(validateZip('7605a'), null);   // non-numeric
  assert.equal(validateZip('abcde'), null);
  assert.equal(validateZip(''), null);
});

test('sqft: required numeric, 300-10000 inclusive', () => {
  assert.equal(validateSqft('300'), 300);     // lower bound
  assert.equal(validateSqft('10000'), 10000); // upper bound
  assert.equal(validateSqft('1850'), 1850);
  assert.equal(validateSqft('299'), null);    // below
  assert.equal(validateSqft('10001'), null);  // above
  assert.equal(validateSqft('1850.5'), null); // non-integer
  assert.equal(validateSqft('abc'), null);
  assert.equal(validateSqft(''), null);       // required
});

test('bedrooms: optional segmented enum 2/3/4/5+', () => {
  assert.equal(validateBedrooms(''), null);   // skippable
  assert.equal(validateBedrooms('2'), '2');
  assert.equal(validateBedrooms('5+'), '5+');
  assert.equal(validateBedrooms('1'), undefined);   // not an option
  assert.equal(validateBedrooms('6'), undefined);
  assert.equal(validateBedrooms('three'), undefined);
});

test('validateAll: estimate-only (no consent) passes on zip + sqft, collects no contact', () => {
  const res = validateAll({ zip: '76052', sqft: '1850', bedrooms: '' });
  assert.equal(res.ok, true);
  assert.equal(res.data.zip, '76052');
  assert.equal(res.data.sqft, 1850);
  assert.equal(res.data.bedrooms, null);
  assert.equal(res.data.ebook_opt_in, false);
  assert.equal(res.data.email, null);
  assert.equal(res.data.name, null);
  assert.equal(res.data.phone, null);
  assert.equal(res.data.lead_type, null);
});

test('validateAll: the free-guide box requires name, email, phone and who they are', () => {
  const empty = validateAll({ zip: '76052', sqft: '1850', bedrooms: '3', ebook_opt_in: true });
  assert.equal(empty.ok, false);
  assert.deepEqual(Object.keys(empty.errors).sort(), ['email', 'lead_type', 'name', 'phone']);

  const bad = validateAll({ zip: '76052', sqft: '1850', bedrooms: '3', ebook_opt_in: true, name: 'J', email: 'nope', phone: '12345', lead_type: 'landlord' });
  assert.deepEqual(Object.keys(bad.errors).sort(), ['email', 'lead_type', 'name', 'phone']);

  const good = validateAll({ zip: '76052', sqft: '1850', bedrooms: '3', ebook_opt_in: true, name: '  Jon   Westrom ', email: 'jon@westromgroup.com', phone: '(817) 706-0688', lead_type: 'Owner' });
  assert.equal(good.ok, true);
  assert.equal(good.data.name, 'Jon Westrom');
  assert.equal(good.data.email, 'jon@westromgroup.com');
  assert.equal(good.data.phone, '+18177060688');
  assert.equal(good.data.lead_type, 'owner');
  assert.equal(good.data.ebook_opt_in, true);
});

test('validateName: a real name, never a link or an address', () => {
  assert.equal(validateName('Ana'), 'Ana');
  assert.equal(validateName('José Núñez'), 'José Núñez');
  assert.equal(validateName('A'), null);
  assert.equal(validateName('12345'), null);
  assert.equal(validateName('visit https://spam.example'), null);
  assert.equal(validateName('me@x.com'), null);
});

test('validateLeadType: owner, tenant, vendor or other only', () => {
  for (const t of LEAD_TYPES) assert.equal(validateLeadType(t), t);
  assert.equal(validateLeadType('VENDOR'), 'vendor');
  assert.equal(validateLeadType('agent'), null);
  assert.equal(validateLeadType(''), null);
});

test('validateAll: email is ignored (null) when the consent box is unchecked', () => {
  const res = validateAll({ zip: '76052', sqft: '1850', email: 'not-validated-when-unchecked', ebook_opt_in: false });
  assert.equal(res.ok, true);
  assert.equal(res.data.email, null);
});

test('validateAll: collects only property-field errors when not opted in', () => {
  const res = validateAll({ zip: '7', sqft: '50', bedrooms: '' });
  assert.equal(res.ok, false);
  assert.deepEqual(Object.keys(res.errors).sort(), ['sqft', 'zip']);
});
