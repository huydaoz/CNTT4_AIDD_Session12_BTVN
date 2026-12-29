import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

test('từ chối hủy lịch đã hủy trước đó', async () => {
  const created = await app.book({date: '2099-05-01', title: 'Họp thử nghiệm'});
  assert.equal(created.status, 201);
  const target = (await app.listBookings()).find((item) => item.title === 'Họp thử nghiệm');

  const firstCancel = await app.api(`/api/bookings/${target.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(firstCancel.status, 200);

  const secondCancel = await app.api(`/api/bookings/${target.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(secondCancel.status, 400);
  assert.match(secondCancel.body.error, /đã được hủy/i);
});

test('từ chối hủy lịch đã bắt đầu', async () => {
  const created = await app.book({
    date: '2020-01-01',
    startTime: '09:00',
    endTime: '10:00',
    title: 'Lịch đã qua',
  });
  assert.equal(created.status, 201);
  const target = (await app.listBookings()).find((item) => item.title === 'Lịch đã qua');

  const response = await app.api(`/api/bookings/${target.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(response.status, 400);
  assert.match(response.body.error, /đã bắt đầu/i);

  const saved = (await app.listBookings()).find((item) => item.id === target.id);
  assert.equal(saved.status, 'booked');
});
