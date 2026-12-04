const form = document.querySelector('#form-orcamento');
const service = form.elements.servico;
const motorcycle = form.elements.moto;
const details = form.elements.detalhes;

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
  });
});

motorcycle.addEventListener('input', () => motorcycle.setCustomValidity(''));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const model = motorcycle.value.trim();
  if (!model) {
    motorcycle.setCustomValidity('Informe o modelo e o ano da moto.');
    motorcycle.reportValidity();
    return;
  }

  const message = [
    'Olá, Bruno Motos! Gostaria de pedir um orçamento.',
    `Assunto: ${service.value}`,
    `Moto: ${model}`,
  ];
  const note = details.value.trim();
  if (note) message.push(`Detalhes: ${note}`);

  const whatsapp = new URL(form.dataset.whatsapp);
  whatsapp.searchParams.set('text', message.join('\n'));
  window.location.assign(whatsapp);
});

form.hidden = false;
