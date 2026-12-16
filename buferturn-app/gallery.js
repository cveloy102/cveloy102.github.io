const controls = document.querySelector('[data-gallery]');
const buttons = controls.querySelectorAll('button');
const preview = document.querySelector('#desktop');
const image = preview.querySelector('img');
const caption = document.querySelector('.systems');
const sizes = {
  windows: [540, 664],
  macos: [828, 1096],
  linux: [682, 845],
};

for (const button of buttons) {
  button.addEventListener('click', () => {
    const os = button.dataset.os;
    const label = button.textContent;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    preview.href = os + '.png';
    image.alt = 'Увеличить снимок ленты BuferTURN на ' + label;
    [image.width, image.height] = sizes[os];
    image.src = preview.href;
    caption.textContent = (os === 'linux' ? 'Linux (тестовая сборка)' : label) + ' + Android';
  });
}
controls.hidden = false;
