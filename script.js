var hdr = document.getElementById('hdr');
window.addEventListener('scroll', function(){
  hdr.classList.toggle('is-scrolled', window.scrollY > 120);
}, {passive:true});

var burger = document.getElementById('burger');
var mnav = document.getElementById('mnav');
function closeMnav(returnFocus){
  if (!mnav || !mnav.classList.contains('is-open')) return;
  mnav.classList.remove('is-open');
  if (burger) {
    burger.classList.remove('is-on');
    burger.setAttribute('aria-expanded', 'false');
    if (returnFocus) burger.focus();
  }
}
if (burger && mnav) {
  burger.addEventListener('click', function(){
    var open = mnav.classList.toggle('is-open');
    burger.classList.toggle('is-on', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mnav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ closeMnav(false); });
  });
}

// Клавиатурная навигация по выпадающим подменю шапки («Для компаний», «Для себя»):
// раскрытие при фокусе с клавиатуры, по ArrowDown / Space; переход по пунктам
// стрелками и Tab; закрытие по Escape (включая подменю, открытое мышью, и mnav).
(function(){
  var items = [].slice.call(document.querySelectorAll('.mainnav .navitem')).filter(function(it){
    return !!it.querySelector(':scope > .sub');
  });
  if (!items.length) return;
  var usingPointer = false;
  document.addEventListener('pointerdown', function(){ usingPointer = true; }, true);
  document.addEventListener('keydown', function(){ usingPointer = false; }, true);

  function setOpen(it, open){
    var trigger = it.querySelector(':scope > a');
    it.classList.toggle('is-open', open);
    if (open) it.classList.remove('is-dismissed');
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeAll(except, dismissHover){
    items.forEach(function(it){
      if (it === except) return;
      var wasActive = it.classList.contains('is-open') || it.matches(':hover') || it.contains(document.activeElement);
      setOpen(it, false);
      if (dismissHover && wasActive) it.classList.add('is-dismissed');
    });
  }

  items.forEach(function(it, idx){
    var trigger = it.querySelector(':scope > a');
    var sub = it.querySelector(':scope > .sub');
    var links = [].slice.call(sub.querySelectorAll('a'));
    if (!sub.id) sub.id = 'navsub-' + (idx + 1);
    if (trigger) {
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', sub.id);
    }

    it.addEventListener('mouseleave', function(){
      it.classList.remove('is-dismissed');
    });

    it.addEventListener('focusin', function(){
      if (!usingPointer && !it.classList.contains('is-dismissed')) {
        closeAll(it, false);
        setOpen(it, true);
      }
    });

    it.addEventListener('focusout', function(e){
      var next = e.relatedTarget;
      if (!next || !it.contains(next)) {
        setOpen(it, false);
        it.classList.remove('is-dismissed');
      }
    });

    if (trigger) {
      trigger.addEventListener('keydown', function(e){
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          closeAll(it, false);
          setOpen(it, true);
          void sub.offsetHeight;
          if (links[0]) links[0].focus();
        } else if (e.key === 'ArrowUp') {
          if (it.classList.contains('is-open')) {
            e.preventDefault();
            void sub.offsetHeight;
            if (links.length) links[links.length - 1].focus();
          }
        } else if (e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          var willOpen = !it.classList.contains('is-open');
          closeAll(it, false);
          setOpen(it, willOpen);
          if (!willOpen) it.classList.add('is-dismissed');
        }
      });
    }

    sub.addEventListener('keydown', function(e){
      var i = links.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        links[(i + 1) % links.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (i === 0 && trigger) trigger.focus();
        else links[(i - 1 + links.length) % links.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        links[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        links[links.length - 1].focus();
      }
    });
  });

  document.addEventListener('click', function(e){
    if (!e.target.closest('.mainnav .navitem')) closeAll(null, false);
  });

  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    var activeItem = document.activeElement && document.activeElement.closest('.mainnav .navitem');
    var hadOpen = items.some(function(it){ return it.classList.contains('is-open') || it.matches(':hover'); });
    if (hadOpen || activeItem) {
      closeAll(null, true);
      if (activeItem) {
        var trig = activeItem.querySelector(':scope > a');
        if (trig && document.activeElement !== trig) trig.focus();
      }
    }
    closeMnav(true);
  });
})();

function closeModals(){
  document.querySelectorAll('.modal.is-open').forEach(function(m){ m.classList.remove('is-open'); });
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open]').forEach(function(el){
  el.addEventListener('click', function(){
    mnav.classList.remove('is-open');
    burger.classList.remove('is-on');
    var m = document.getElementById(el.getAttribute('data-open') || 'callback');
    if (!m) return;
    m.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    // кнопка может сразу выбрать нужный вариант в форме окна (например, версию курса)
    var v = el.getAttribute('data-version');
    var pick = v && m.querySelector('[data-switch] button[data-val="' + v + '"]');
    if (pick) pick.click();
  });
});
document.querySelectorAll('[data-close]').forEach(function(el){
  el.addEventListener('click', closeModals);
});
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape') closeModals();
});

var seg = document.querySelector('[data-seg]');
if (seg) {
  seg.addEventListener('click', function(e){
    var b = e.target.closest('button[data-set]');
    if (!b) return;
    var v = b.getAttribute('data-set');
    seg.querySelectorAll('button').forEach(function(x){ x.classList.toggle('is-on', x === b); });
    document.querySelectorAll('[data-ver]').forEach(function(el){
      el.classList.toggle('is-on', el.getAttribute('data-ver') === v);
    });
  });
}

document.querySelectorAll('[data-gallery]').forEach(function(g){
  var label = g.querySelector('.gallery__main span');
  var thumbs = g.querySelectorAll('.gallery__thumbs button');
  thumbs.forEach(function(b, i){
    b.addEventListener('click', function(){
      thumbs.forEach(function(x){ x.classList.toggle('is-on', x === b); });
      if (label) label.textContent = 'Фотография ' + (i + 1);
    });
  });
});

// фильтр тем: одна активная, повторный клик снимает выбор
document.querySelectorAll('[data-topics]').forEach(function(box){
  var btns = box.querySelectorAll('button');
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      var on = !b.classList.contains('is-on');
      btns.forEach(function(x){ x.classList.remove('is-on'); });
      b.classList.toggle('is-on', on);
    });
  });
});

// «Показать еще» раскрывает скрытые карточки и прячется
document.querySelectorAll('[data-more]').forEach(function(btn){
  btn.addEventListener('click', function(){
    var grid = document.getElementById(btn.getAttribute('data-more'));
    if (grid) grid.classList.add('is-expanded');
    btn.parentNode.style.display = 'none';
  });
});

// содержание статьи подсвечивает текущий раздел + быстрый возврат к оглавлению на мобильной
var toc = document.querySelector('[data-toc]');
if (toc) {
  if (!toc.id) toc.id = 'toc';
  var tocLinks = toc.querySelectorAll('a');
  var tocHeads = Array.prototype.map.call(tocLinks, function(a){ return document.querySelector(a.getAttribute('href')); });
  var tocFab = document.querySelector('.toc-fab');
  if (!tocFab) {
    tocFab = document.createElement('a');
    tocFab.href = '#' + toc.id;
    tocFab.className = 'toc-fab';
    tocFab.setAttribute('aria-label', 'Вернуться к содержанию');
    tocFab.innerHTML =
      '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9 14V4M4.5 8.5 9 4l4.5 4.5"/></svg><span>К&nbsp;содержанию</span>';
    document.body.appendChild(tocFab);
  }
  var artSec = toc.closest('section') || document.querySelector('article.prose');
  var syncToc = function(){
    var cur = 0;
    tocHeads.forEach(function(h, i){ if (h && h.getBoundingClientRect().top < 170) cur = i; });
    tocLinks.forEach(function(a, i){ a.classList.toggle('is-on', i === cur); });
    var tocRect = toc.getBoundingClientRect();
    var artRect = artSec ? artSec.getBoundingClientRect() : null;
    var passedToc = tocRect.bottom < 72;
    var stillInArticle = !artRect || artRect.bottom > 180;
    tocFab.classList.toggle('is-show', passedToc && stillInArticle);
  };
  window.addEventListener('scroll', syncToc, {passive:true});
  window.addEventListener('resize', syncToc, {passive:true});
  syncToc();
}

// «Поделиться»: единая сборка ссылок VK, Telegram, WhatsApp для всех статей
(function(){
  var shareLinks = document.querySelectorAll('[data-share]');
  if (!shareLinks.length) return;
  var cleanUrl = location.href.split('#')[0];
  var h1 = document.querySelector('h1');
  var title = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title;
  var u = encodeURIComponent(cleanUrl);
  var t = encodeURIComponent(title);
  var map = {
    vk: 'https://vk.com/share.php?url=' + u + '&title=' + t,
    tg: 'https://t.me/share/url?url=' + u + '&text=' + t,
    wa: 'https://wa.me/?text=' + t + '%20' + u
  };
  shareLinks.forEach(function(a){
    var k = a.getAttribute('data-share');
    if (map[k]) a.href = map[k];
  });
})();

// переключатель внутри формы: «для себя / для компании» показывает свой набор полей
document.querySelectorAll('[data-switch]').forEach(function(seg){
  var form = seg.closest('form');
  var hidden = form && form.querySelector('input[name="' + seg.getAttribute('data-switch') + '"]');
  seg.addEventListener('click', function(e){
    var b = e.target.closest('button[data-val]');
    if (!b) return;
    seg.querySelectorAll('button').forEach(function(x){ x.classList.toggle('is-on', x === b); });
    var val = b.getAttribute('data-val');
    form.querySelectorAll('[data-show]').forEach(function(el){ el.hidden = el.getAttribute('data-show') !== val; });
    if (hidden) hidden.value = b.textContent.trim();
  });
});

// плитка темы подставляет тему в форму обращения
document.querySelectorAll('[data-topic]').forEach(function(t){
  t.addEventListener('click', function(){
    var field = document.getElementById(t.getAttribute('data-target'));
    if (field) field.value = t.getAttribute('data-topic');
    document.querySelectorAll('[data-topic]').forEach(function(x){ x.classList.toggle('is-on', x === t); });
    var form = field && field.closest('form');
    if (!form) return;
    var label = form.querySelector('[data-topic-label]');
    if (label) label.textContent = t.textContent.trim();
    // форма рядом — не дергаем страницу; на телефоне она ниже плиток, туда и ведем
    if (form.getBoundingClientRect().top > window.innerHeight * 0.6) {
      form.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// отправка формы ведет на страницу «Спасибо» в дизайне
document.querySelectorAll('form[data-thanks]').forEach(function(f){
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var isDesign = /\/design\//.test(location.pathname);
    var target = isDesign ? 'spasibo.html' : 'design/spasibo.html';
    location.href = target + '?from=' + encodeURIComponent(f.getAttribute('data-thanks'));
  });
});

// MAX: прямой ссылки на чат по номеру у мессенджера нет, контакт ищут по
// телефону. Поэтому ссылка открывает окно с номером и кнопками «Скопировать»
// и «Позвонить». Без скрипта ссылка не ведёт на публичный канал MAX.
document.querySelectorAll('[data-max]').forEach(function(a){
  a.addEventListener('click', function(e){
    var m = document.getElementById('maxinfo');
    if (!m) return;
    e.preventDefault();
    mnav.classList.remove('is-open');
    burger.classList.remove('is-on');
    m.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
});

(function(){
  var links = [].slice.call(document.querySelectorAll('[data-max-specialist]'));
  if (!links.length) return;
  var modal = document.getElementById('maxspec');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'maxspec';
    modal.innerHTML =
      '<div class="modal__back" data-close></div>' +
      '<div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="msTitle">' +
        '<button class="modal__x" data-close aria-label="Закрыть">&times;</button>' +
        '<h2 id="msTitle">Связаться в&nbsp;MAX</h2>' +
        '<p>Контакт специалиста по&nbsp;ортопедическим изделиям в&nbsp;мессенджере MAX привязан к&nbsp;номеру телефона:</p>' +
        '<p style="margin:14px 0 6px;font-size:26px;font-weight:700;letter-spacing:-.02em;color:var(--navy)"><a href="tel:+79216573909" style="color:inherit;text-decoration:none">+7 (921) 657-39-09</a></p>' +
        '<p data-max-sel hidden style="margin:0 0 14px;padding:10px 14px;border-radius:12px;background:var(--tint,#F2F5FB);font-size:14px;line-height:1.45;color:var(--navy)"></p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">' +
          '<button type="button" class="btn btn--fill" data-copy="+79216573909" style="flex:1 1 180px">Скопировать номер</button>' +
          '<a href="tel:+79216573909" class="btn" style="flex:1 1 140px;text-align:center">Позвонить</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.querySelectorAll('[data-close]').forEach(function(el){ el.addEventListener('click', closeModals); });
  }
  links.forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      if (mnav) mnav.classList.remove('is-open');
      if (burger) burger.classList.remove('is-on');
      var selEl = modal.querySelector('[data-max-sel]');
      if (selEl) {
        if (window.__nsSelectionText) {
          selEl.textContent = 'Ваш выбор: ' + window.__nsSelectionText;
          selEl.hidden = false;
        } else {
          selEl.hidden = true;
        }
      }
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });
})();
document.querySelectorAll('[data-copy]').forEach(function(b){
  b.addEventListener('click', function(){
    var text = b.getAttribute('data-copy');
    var label = b.textContent;
    function done(){ b.textContent = 'Номер скопирован'; setTimeout(function(){ b.textContent = label; }, 2000); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function(){});
    } else {
      var t = document.createElement('textarea');
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (err) {}
      t.remove();
    }
  });
});

// текст «Спасибо» зависит от того, из какой формы пришла заявка
var thanksBox = document.querySelector('[data-thanks-page]');
if (thanksBox) {
  var variants = {
    discuss: ['Заявка отправлена', 'Свяжемся с вами, чтобы обсудить задачу.'],
    company: ['Заявка отправлена', 'Свяжемся с вами, уточним задачу и предложим подходящий формат работы.'],
    course: ['Заявка на курс принята', 'Пришлем подробности о курсе и выбранной версии.'],
    contacts: ['Сообщение отправлено', 'Спасибо за обращение – скоро ответим.'],
    partner: ['Заявка отправлена', 'Свяжемся с вами, чтобы обсудить совместную разработку.'],
    launch: ['Вы в списке', 'Сообщим о запуске, как только разработка будет готова.'],
    consult: ['Спасибо', 'Администратор свяжется с вами, уточнит детали и предложит возможное время консультации.']
  };
  var v = variants[new URLSearchParams(location.search).get('from')] || variants.contacts;
  thanksBox.querySelector('h1').textContent = v[0];
  thanksBox.querySelector('p').textContent = v[1];
}

var reveals = [].slice.call(document.querySelectorAll('[data-rv]'));
function showAll(){
  reveals.forEach(function(el){ el.classList.add('is-in'); });
}
// Первый экран видно без прокрутки, поэтому он проявляется сразу при загрузке,
// а не через наблюдателя: тот не засчитывает нижние 12% экрана, и подпись к фото
// на мобильной — она стоит ровно там — ждала бы скролла.
var atOnce = [].slice.call(document.querySelectorAll('.dhero [data-rv], .dcohero [data-rv]'));
if (atOnce.length) {
  reveals = reveals.filter(function(el){ return atOnce.indexOf(el) === -1; });
  atOnce.forEach(function(el){
    el.style.transitionDelay = el.style.getPropertyValue('--d') || '0s';
  });
  void document.body.offsetHeight; // рефлоу: стартовое состояние зафиксировано, переход сыграет
  atOnce.forEach(function(el){ el.classList.add('is-in'); });
}
if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  showAll();
} else {
  var fired = false;
  var io = new IntersectionObserver(function(entries){
    fired = true;
    entries.forEach(function(en){
      if(!en.isIntersecting) return;
      en.target.style.transitionDelay = en.target.style.getPropertyValue('--d') || '0s';
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, {rootMargin: '0px 0px -12% 0px', threshold: 0.08});
  reveals.forEach(function(el){ io.observe(el); });
  // страховка: вкладка открыта в фоне или наблюдатель не сработал — показываем все
  setTimeout(function(){ if(!fired) showAll(); }, 1600);
}

// Отзывы компаний: превью-карточки .drev[data-rev] и просмотр скана крупно.
// Скан лежит в design/assets/reviews/<id>.jpg, превью — <id>-sm.jpg; превью
// подставляется только карточкам без hidden (для скрытых файла еще нет).
// Карточка, у которой превью все же не загрузилось, скрывается; если скрыты
// все — скрывается и блок, и ссылки на него. Адрес вида #review-<id> (с
// логотипа на главной) прокручивает к карточке и сразу открывает скан.
(function(){
  var cards = [].slice.call(document.querySelectorAll('.drev[data-rev]'));
  if (!cards.length) return;
  // сканы лежат в design/assets/reviews; страницы прототипа — в корне
  var DIR = (/\/design\//.test(location.pathname) ? '' : 'design/') + 'assets/reviews/';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var arrowL = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 9H3M8 4 3 9l5 5"/></svg>';
  var arrowR = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h12M10 4l5 5-5 5"/></svg>';

  var viewer = document.createElement('div');
  viewer.className = 'modal modal--rev';
  viewer.id = 'revview';
  viewer.innerHTML =
    '<div class="modal__back" data-close></div>' +
    '<div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="drvName">' +
      '<button class="modal__x" data-close aria-label="Закрыть">&times;</button>' +
      '<div class="drv__head"><span class="drv__name" id="drvName"></span><span class="drv__meta"></span></div>' +
      '<div class="drv__sheet"><img alt=""></div>' +
      '<a class="drv__full" target="_blank" rel="noopener">Открыть скан в&nbsp;полном размере</a>' +
      '<div class="drv__nav"><button type="button" data-step="-1">' + arrowL + 'Предыдущий</button>' +
      '<button type="button" data-step="1">Следующий' + arrowR + '</button></div>' +
    '</div>';
  document.body.appendChild(viewer);
  viewer.querySelectorAll('[data-close]').forEach(function(el){ el.addEventListener('click', closeModals); });
  var vName = viewer.querySelector('.drv__name');
  var vMeta = viewer.querySelector('.drv__meta');
  var vImg  = viewer.querySelector('.drv__sheet img');
  var vNav  = viewer.querySelector('.drv__nav');
  var vFull = viewer.querySelector('.drv__full');
  var cur = null;

  function shown(){ return cards.filter(function(c){ return !c.hidden; }); }
  function open(card){
    cur = card;
    var name = card.querySelector('.drev__name').textContent;
    var meta = card.querySelector('.drev__meta');
    vName.textContent = name;
    vMeta.textContent = meta ? meta.textContent : '';
    vImg.src = vFull.href = DIR + card.getAttribute('data-rev') + '.jpg';
    vImg.alt = 'Отзыв компании ' + name;
    vNav.hidden = shown().length < 2;
    viewer.classList.add('is-open');
    viewer.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function step(d){
    var list = shown(), i = list.indexOf(cur);
    if (i < 0) return;
    open(list[(i + d + list.length) % list.length]);
  }
  vNav.addEventListener('click', function(e){
    var b = e.target.closest('[data-step]');
    if (b) step(+b.getAttribute('data-step'));
  });
  document.addEventListener('keydown', function(e){
    if (!viewer.classList.contains('is-open')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  cards.forEach(function(c){ c.addEventListener('click', function(){ open(c); }); });

  function go(id){
    var card = document.getElementById(id);
    if (card && card.classList.contains('drev') && !card.hidden) {
      cards.forEach(function(c){ c.classList.toggle('is-target', c === card); });
      card.scrollIntoView({block:'center', behavior: reduce ? 'auto' : 'smooth'});
      open(card);
    } else {
      var sec = document.getElementById('reviews');
      if (sec && !sec.hidden) sec.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
    }
  }
  document.querySelectorAll('[data-rev-link]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      go(a.getAttribute('href').slice(1));
    });
  });

  // когда ясно, какие превью есть, прячем пустое и отрабатываем адрес
  var left = cards.length;
  function settled(){
    if (--left > 0) return;
    document.querySelectorAll('[data-reviews]').forEach(function(grid){
      if (grid.querySelector('.drev:not([hidden])')) return;
      var sec = grid.closest('section');
      if (sec) sec.hidden = true;
    });
    document.querySelectorAll('[data-rev-link]').forEach(function(a){
      var c = document.getElementById(a.getAttribute('href').slice(1));
      if (!c || c.hidden) a.hidden = true;
    });
    var sec = document.getElementById('reviews');
    if (sec && sec.hidden) {
      document.querySelectorAll('a[href="#reviews"]').forEach(function(a){
        var box = a.closest('.dsec__btn') || a;
        box.hidden = true;
      });
    }
    if (/^#review-/.test(location.hash)) go(location.hash.slice(1));
  }
  cards.forEach(function(c){
    var img = c.querySelector('img');
    if (c.hidden || !img) { c.hidden = true; settled(); return; }
    img.addEventListener('load', settled);
    img.addEventListener('error', function(){ c.hidden = true; settled(); });
    img.src = DIR + c.getAttribute('data-rev') + '-sm.jpg';
  });
})();

// Вкладки [data-tabs]: список строится по заголовкам панелей [data-tab],
// показана одна панель. Класс --live включает вид вкладок (в CSS — только
// на широком экране); без скрипта панели остаются обычными карточками.
document.querySelectorAll('[data-tabs]').forEach(function(box){
  var panels = [].slice.call(box.querySelectorAll('[data-tab]'));
  if (panels.length < 2) return;
  var nav = document.createElement('div');
  nav.className = 'dk-prog__nav';
  nav.setAttribute('role', 'tablist');
  var tabs = panels.map(function(panel, i){
    var id = 'tab-' + Math.random().toString(36).slice(2, 8);
    var b = document.createElement('button');
    b.type = 'button';
    b.id = id;
    b.setAttribute('role', 'tab');
    b.innerHTML = '<span class="dk-prog__n">' + ('0' + (i + 1)).slice(-2) + '</span>' +
                  '<span class="dk-prog__t">' + panel.querySelector('h3').innerHTML + '</span>';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', id);
    b.addEventListener('click', function(){ show(i); });
    b.addEventListener('keydown', function(e){
      var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = (i + d + panels.length) % panels.length;
      show(n); tabs[n].focus();
    });
    nav.appendChild(b);
    return b;
  });
  function show(n){
    tabs.forEach(function(t, i){
      var on = i === n;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[i].classList.toggle('is-on', on);
    });
  }
  box.insertBefore(nav, box.firstChild);
  box.classList.add('dk-prog--live');
  show(0);
});

// Схема «рабочее место — это система» [data-sysmap]: элемент выключается
// и включается нажатием. Выключенный рвет свою связь с центром, а центр
// показывает, что поза нарушается, — пока выключен хотя бы один элемент.
document.querySelectorAll('[data-sysmap]').forEach(function(map){
  var state = map.querySelector('.dk-map__state');
  function sync(){
    var off = map.querySelectorAll('.dk-map__node.is-off').length;
    map.classList.toggle('is-broken', off > 0);
    if (state) state.textContent = off ? (off === 1 ? 'нарушается из-за одного элемента' : 'нарушается') : '';
  }
  map.querySelectorAll('[data-node]').forEach(function(node){
    var n = node.getAttribute('data-node');
    var link = map.querySelector('[data-link="' + n + '"]');
    node.addEventListener('click', function(){
      var off = node.classList.toggle('is-off');
      node.setAttribute('aria-pressed', off ? 'false' : 'true');
      if (link) link.classList.toggle('is-off', off);
      sync();
    });
  });
});

// финальная форма: выбор канала связи показывает поле под этот канал
document.querySelectorAll('[data-channels]').forEach(function(form){
  var input = form.querySelector('[data-contact]');
  var kinds = {
    tg:   ['text',  'Ник или номер в Telegram'],
    max:  ['tel',   'Номер телефона в MAX'],
    wa:   ['tel',   'Номер телефона в WhatsApp'],
    mail: ['email', 'Электронная почта'],
    tel:  ['tel',   'Телефон']
  };
  form.querySelectorAll('[data-ch]').forEach(function(b){
    b.addEventListener('click', function(){
      form.querySelectorAll('[data-ch]').forEach(function(x){ x.classList.toggle('is-on', x === b); });
      var k = kinds[b.getAttribute('data-ch')];
      input.type = k[0];
      input.placeholder = k[1];
      input.required = true;
      input.hidden = false;
      input.value = '';
      input.focus();
    });
  });
});
