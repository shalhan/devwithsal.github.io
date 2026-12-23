// Khusus portfolio: tombol WhatsApp menampilkan contoh pesan, tidak mengirim chat ke Polar Chemical.
const waDemo = document.querySelector('#waDemo');
function previewMessage(event) {
  const target = event.target.closest('a[href^="' + WA + '"]');
  if (!target) return;
  event.preventDefault();
  waDemo.querySelector('#waText').textContent =
    new URL(target.href).searchParams.get('text') || 'Chat terbuka tanpa pesan awal, jadi pembeli menulis pertanyaannya sendiri.';
  waDemo.showModal();
}
document.addEventListener('click', previewMessage);
document.addEventListener('auxclick', previewMessage);
waDemo.addEventListener('click', event => {
  if (event.target === waDemo) waDemo.close();
});
