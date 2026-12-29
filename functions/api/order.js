const GAS = 'https://script.google.com/macros/s/AKfycbz3aHdwaG-Y94IbWlnBX_xLVHWj03qJCKqitZBX1n8jMme1Yk2Di4-2Mk3dYR6hS6eQ/exec';
export async function onRequestPost({ request }) {
  const body = await request.text();
  const res = await fetch(GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body, redirect: 'follow' });
  const text = await res.text();
  return new Response(text, { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
