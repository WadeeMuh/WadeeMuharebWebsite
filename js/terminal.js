const terminal = document.querySelector('#terminal');
const output = terminal.querySelector('.term-output');
const input = terminal.querySelector('.term-input');

const commands = {
  'help': () => 'help, whoami, ls projects, cat resume, neofetch, run camrps, clear',

  'whoami': () => "Wadee' Muhareb, CS & Cyber Operations student at the University of Cincinnati.",

  // Reads the names from the project cards, so the list stays in sync
  'ls projects': () => {
    const titles = document.querySelectorAll('.card-front h3');
    return Array.from(titles, title => title.textContent.trim()).join('\n');
  },

  'cat resume': () => [
    'Education: B.S. Computer Science, University of Cincinnati (May 2030)',
    'Languages: Python, C++, JavaScript, Java, SQL, HTML/CSS, GDScript',
    'Systems:   Linux, Docker, SSH, Tailscale, UFW, systemd, Netplan',
    'Full PDF:  open Resume.pdf on the desktop'
  ].join('\n'),

  'neofetch': () => [
    'visitor@wadee-os',
    '----------------',
    'OS:    WadeeOS',
    'Host:  wadeemu.me',
    'Shell: JavaScript',
    'Theme: Pixel sky'
  ].join('\n'),

  'run camrps': () => {
    document.querySelector('[data-window="camrps"]').click();
    return 'Opening CamRPS...';
  }
};

input.addEventListener('keydown', event => {
  if (event.key !== 'Enter') return;
  // Stops Enter from also pressing a button that gets focus next
  event.preventDefault();

  const typed = input.value.trim();
  const command = typed.toLowerCase().replace(/\s+/g, ' ');
  input.value = '';

  if (command === 'clear') {
    output.textContent = '';
    return;
  }

  let result = '';
  if (Object.hasOwn(commands, command)) {
    result = commands[command]();
  } else if (command) {
    result = `${typed}: command not found`;
  }

  // textContent keeps typed input from being read as HTML
  output.textContent += `\n$ ${typed}\n${result}`;
  terminal.scrollTop = terminal.scrollHeight;
});

// Put the cursor in the input when the terminal is opened or clicked
document.querySelector('[data-window="terminal"]').addEventListener('click', () => input.focus());
terminal.querySelector('.term-body').addEventListener('click', () => {
  if (!window.getSelection().toString()) input.focus();
});