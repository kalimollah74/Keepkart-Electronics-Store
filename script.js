function addToCart(btn) {
  const controls = btn.parentElement;
  btn.classList.add('hidden');
  const qtyBox = controls.querySelector('.qty-box');
  qtyBox.classList.remove('hidden');
}

function increaseQty(btn) {
  const qtySpan = btn.parentElement.querySelector('.qty');
  let current = parseInt(qtySpan.textContent);
  qtySpan.textContent = current + 1;
}

function decreaseQty(btn) {
  const controls = btn.parentElement;
  const qtySpan = controls.querySelector('.qty');
  let current = parseInt(qtySpan.textContent);
  if (current > 1) {
    qtySpan.textContent = current - 1;
  } 
}