function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function playerTag(index) {
  return `<span class="player-color--${index}">Player ${index + 1}</span>`;
}

function ssGet(key, fallback = null) {
  const v = sessionStorage.getItem(key);
  return v !== null ? v : fallback;
}

function ssGetInt(key, fallback = 0) {
  return parseInt(ssGet(key, fallback));
}


function ssGetJSON(key, fallback) {
  return JSON.parse(ssGet(key, JSON.stringify(fallback)));
}
