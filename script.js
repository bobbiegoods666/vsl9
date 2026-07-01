(function () {
  var checked  = false;
  var spinning = false;
  var REDIRECT_URL = 'https://mypedidoonlins.sbs/';

  function toggleCap() {
    if (spinning) return;
    if (checked) {
      checked = false;
      document.getElementById('chk').classList.remove('checked');
      return;
    }
    spinning = true;
    var chk = document.getElementById('chk');
    chk.classList.add('spin');
    setTimeout(function () {
      spinning = false;
      chk.classList.remove('spin');
      chk.classList.add('checked');
      checked = true;
    }, 900);
  }

  function handleBtn() {
    if (!checked) {
      var box = document.getElementById('capBox');
      box.classList.add('error');
      setTimeout(function () { box.classList.remove('error'); }, 800);
      return;
    }
    var btn = document.getElementById('mainBtn');
    var txt = document.getElementById('btnText');
    var ic  = document.getElementById('btnIcon');

    btn.classList.add('loading');
    txt.textContent = 'Redirecionando...';

    ic.setAttribute('viewBox', '0 0 24 24');
    ic.innerHTML = '<path d="M21 12a9 9 0 1 1-6.219-8.56" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/>';

    var angle = 0;
    var spinI = setInterval(function () {
      angle += 15;
      ic.style.transform = 'rotate(' + angle + 'deg)';
      ic.style.transformOrigin = 'center';
    }, 30);

    setTimeout(function () {
      clearInterval(spinI);
      window.location.href = REDIRECT_URL;
    }, 1500);
  }

  document.getElementById('capBox').addEventListener('click', toggleCap);
  document.getElementById('mainBtn').addEventListener('click', handleBtn);
})();
