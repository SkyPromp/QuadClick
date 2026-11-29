const default_settings = {
    line_thickness: 1,
    line_colour: '#ff0000',
    scroll_speed: 20,
    top_left: 'h',
    top_right: 'l',
    bottom_left: 'j',
    bottom_right: 'k',
    undo: 'u',
    left_click: 'c',
    page_down: '!j',
    page_up: '!k',
    scroll_down: '+j',
    scroll_up: '+k',
    activate_mode: '!m',
    deactivate_mode: '!c'
};

const line_thickness = document.getElementById('line_thickness');
chrome.storage.sync.get(['line_thickness'], (v => {
    line_thickness.value = v.line_thickness ?? `${default_settings.line_thickness}`;
    document.getElementById('label_line_thickness').innerText = `Thickness (${v.line_thickness ?? `${default_settings.line_thickness}`})`;
}));

line_thickness.addEventListener('change', (event) => {
    chrome.storage.sync.set({line_thickness: event.target.value});
    document.getElementById('label_line_thickness').innerText = `Thickness (${event.target.value})`;
});

const line_colour_picker = document.getElementById('line_colour_picker');
chrome.storage.sync.get(['line_colour'], (v => line_colour_picker.value = v.line_colour ?? default_settings.line_colour));

line_colour_picker.addEventListener('change', (event) => {
    chrome.storage.sync.set({line_colour: event.target.value});
});

const scroll_speed = document.getElementById('scroll_speed');
chrome.storage.sync.get(['scroll_speed'], (v => {
    scroll_speed.value = v.scroll_speed ?? `${default_settings.scroll_speed}`;
    document.getElementById('label_scroll_speed').innerText = `Scroll speed (${v.scroll_speed ?? `${default_settings.scroll_speed}`})`;
}));

scroll_speed.addEventListener('change', (event) => {
    chrome.storage.sync.set({scroll_speed: event.target.value});
    document.getElementById('label_scroll_speed').innerText = `Scroll speed (${event.target.value})`;
});

const char_settings = {
    top_left: ['Top left', default_settings.top_left],
    top_right: ['Top right', default_settings.top_right],
    bottom_left: ['Bottom left', default_settings.bottom_left],
    bottom_right: ['Bottom right', default_settings.bottom_right],
    undo: ['Undo', default_settings.undo],
    left_click: ['Left click', default_settings.left_click],
    page_down: ['Page down', default_settings.page_down],
    page_up: ['Page up', default_settings.page_up],
    scroll_down: ['Scroll down', default_settings.scroll_down],
    scroll_up: ['Scroll up', default_settings.scroll_up],
    activate_mode: ['Activate mode', default_settings.activate_mode],
    deactivate_mode: ['Deactivate mode', default_settings.deactivate_mode],
};

const toast = document.getElementById('toast');

for (const [name, [title, char]] of Object.entries(char_settings)) {
    let el = document.createElement('div');

    el.innerHTML = `
        <label for='${name}'>${title}: </label>
        <input type='text' id='${name}' maxlength='3' value='${char}'>
    `;
    el.className = 'aligned_input';

    const input = el.querySelector(`#${name}`);

    chrome.storage.sync.get([name], (v => input.value = v[name] ?? char));

    el.addEventListener('change', (event) => {
        if (!/^[!]?[+]?[^!+]$/.test(event.target.value)) {
            toast.textContent = `Invalid key (${event.target.value})`
            toast.classList.remove('toast');
            void toast.offsetWidth;
            toast.classList.add('toast');

            chrome.storage.sync.get([name], (v => event.target.value = v[name] ?? char));

            return;
        }

        chrome.storage.sync.set({[name]: event.target.value});
    });

    document.getElementById('keybindings').appendChild(el);
}

document.getElementById('reset_settings').addEventListener('click', (event) =>
{
    if (!confirm('Are you sure you want to reset your settings?')) return;

    for (const [name, [title, char]] of Object.entries(char_settings)) {
        chrome.storage.sync.set({[name]: char});

        const input = document.querySelector(`#${name}`);
        input.value = char;
    }

    let input = document.getElementById('line_thickness').value = default_settings.line_thickness;
    let label = document.getElementById('label_line_thickness').innerText = `Thickness (${default_settings.line_thickness})`;
    chrome.storage.sync.set({['line_thickness']: default_settings.line_thickness});

    input = document.getElementById('scroll_speed').value = default_settings.scroll_speed;
    label = document.getElementById('label_scroll_speed').innerText = `Scroll speed (${default_settings.scroll_speed})`;
    chrome.storage.sync.set({['scroll_speed']: default_settings.scroll_speed});

    input = document.getElementById('line_colour_picker').value = default_settings.line_colour;
    chrome.storage.sync.set({['line_colour']: default_settings.line_colour});
});
