const form = document.getElementById('bookingForm');
const result = document.getElementById('result');
const productField = document.getElementById('product');

const setDefaultDate = () => {
  const dateInput = document.getElementById('date');
  const today = new Date();
  today.setDate(today.getDate() + 1);
  dateInput.min = today.toISOString().split('T')[0];
  dateInput.value = dateInput.min;
};

const bindQuickBookingButtons = () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach((card) => {
    const button = card.querySelector('.book-btn');
    button.addEventListener('click', () => {
      const product = card.dataset.product;
      productField.value = product;
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      productField.focus();
    });
  });
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const product = document.getElementById('product').value;
  const date = document.getElementById('date').value;
  const guests = document.getElementById('guests').value;
  const phone = document.getElementById('phone').value;

  if (!product || !date || !guests || !phone) {
    result.textContent = '请完整填写预订信息。';
    result.style.color = '#b91c1c';
    return;
  }

  const orderId = `TRIP-${Date.now().toString().slice(-6)}`;

  result.textContent = `预订成功！订单号 ${orderId}，产品：${product}，出行日期：${date}，人数：${guests}。`;
  result.style.color = '#065f46';
  form.reset();
  setDefaultDate();
});

setDefaultDate();
bindQuickBookingButtons();
