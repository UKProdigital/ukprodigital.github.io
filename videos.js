(function () {
  var U = 'utm_source=site&utm_medium=video_gallery&utm_campaign=30-seconds-each';
  var packs = [
    {
      id: 'executor',
      base: '00-executor-pack',
      pickerName: 'Executor Pack 2027',
      pickerPrice: '£19 once',
      eyebrow: 'Executor · 2027 rules',
      title: 'Pension & Inheritance Tax: Executor Pack 2027',
      summary: 'The pension and inheritance tax forms an executor has to deal with, and the order to do them in.',
      price: '£19 once for the family pack. £149 once for a firm licence, up to 200 families in total.',
      licence: 'Family pack: one household. Firm licence: up to 200 families in total.',
      inside: '39 pages, 12 documents, 5 letters and 1 Excel workbook.',
      good: 'England and Wales, with Scotland and Northern Ireland differences flagged. It does not work out your tax.',
      fine: 'General guidance, not legal or tax advice.',
      primaryText: 'Get the free sample',
      primaryUrl: 'https://ukprodigital.github.io/?sample=pension&' + U + '&utm_content=executor-sample#signup',
      secondaryText: 'View the pack · £19',
      secondaryUrl: 'https://payhip.com/b/OnhHc?' + U + '&utm_content=executor-pack'
    },
    {
      id: 'talk',
      base: '01-first-conversation',
      pickerName: 'The First Conversation',
      pickerPrice: '£29 one site',
      eyebrow: 'Workplace · Managers',
      title: 'The First Conversation: Difficult Talks at Work',
      summary: 'What to say before a small problem at work becomes a formal grievance or a resignation.',
      price: '£29 once for one site. £129 once for one business, up to ten sites.',
      licence: 'Single-site licence: one site of one business. Firm licence: up to ten sites.',
      inside: '105-page A4 PDF, 14 scripts, 12 printable forms, 7 letters and editable source files.',
      good: 'Plain-English UK employment law and a dated timetable of 2027 changes.',
      fine: 'General guidance, not legal advice.',
      primaryText: 'Get the free sample',
      primaryUrl: 'https://ukprodigital.github.io/?sample=talk&' + U + '&utm_content=talk-sample#signup',
      secondaryText: 'View the pack · £29',
      secondaryUrl: 'https://payhip.com/b/50kia?' + U + '&utm_content=talk-pack'
    },
    {
      id: 'death',
      base: '02-when-someone-dies',
      pickerName: 'When Someone Dies',
      pickerPrice: '£19 once',
      eyebrow: 'Family · England and Wales',
      title: 'When Someone Dies: Family Pack',
      summary: 'What to do when someone dies, in the order things usually happen. Written to be filled in and kept.',
      price: '£19 once for the family pack. £99 once for a funeral-home branch licence, up to 200 families in total.',
      licence: 'Family pack: one household. Branch licence: one branch, up to 200 families in total.',
      inside: '92 pages, 18 short documents, 14 ready letters, 10 phone scripts and Excel trackers.',
      good: 'A one-page roadmap for the fridge and a Family Folder to keep the rest in order. England and Wales, with Scotland and Northern Ireland differences flagged.',
      fine: 'General guidance, not legal advice.',
      primaryText: 'Get the free sample',
      primaryUrl: 'https://ukprodigital.github.io/?sample=death&' + U + '&utm_content=death-sample#signup',
      secondaryText: 'View the pack · £19',
      secondaryUrl: 'https://payhip.com/b/nvFhc?' + U + '&utm_content=death-pack'
    },
    {
      id: 'ai',
      base: '03-ai-governance',
      pickerName: 'AI Governance Pack',
      pickerPrice: '£149 one business',
      eyebrow: 'Businesses · AI',
      title: 'AI Governance Pack for UK Small Businesses',
      summary: 'The written answer to the AI questions clients, insurers and tender panels ask, with a 30-day plan to put it in place.',
      price: '£149 once for one business. £399 once for a consultant licence covering ten businesses.',
      licence: 'One business, internal use. Consultant licence: up to ten client businesses.',
      inside: '74-page guide, 20 editable Word documents and 4 Excel workbooks.',
      good: 'AI use policy, tool inventory, risk register, incident procedure, training records and client statement.',
      fine: 'General guidance, not legal advice. It does not make your business compliant, certified or approved.',
      primaryText: 'Get the free preview',
      primaryUrl: 'https://ukprodigital.github.io/?sample=ai&' + U + '&utm_content=ai-sample#signup',
      secondaryText: 'View the pack · £149',
      secondaryUrl: 'https://payhip.com/b/PdVWa?' + U + '&utm_content=ai-pack'
    },
    {
      id: 'shift',
      base: '04-shift-manager',
      pickerName: 'Shift Manager Kit',
      pickerPrice: '£49 once',
      eyebrow: 'Shifts · Team leaders',
      title: 'Shift Manager Starter Kit',
      summary: 'Rotas, handovers, opening and closing tools for the person running the shift.',
      price: '£49 once for one workplace. No subscription.',
      licence: 'One workplace. Print as many copies as your workplace needs.',
      inside: '27-page playbook, 13 Excel tools and 23 printable PDF forms, with worked examples.',
      good: 'For shift managers, duty managers, team leaders and supervisors in UK shift workplaces.',
      fine: 'General guidance, not legal advice.',
      primaryText: 'Get the free Handover Log',
      primaryUrl: 'https://ukprodigital.github.io/?sample=shift&' + U + '&utm_content=shift-sample#signup',
      secondaryText: 'View the pack · £49',
      secondaryUrl: 'https://payhip.com/b/0AqcY?' + U + '&utm_content=shift-pack'
    },
    {
      id: 'accountancy',
      base: '05-accountancy-practice',
      pickerName: 'Accountancy AML Pack',
      pickerPrice: '£149 one practice',
      eyebrow: 'Accountancy · AML',
      title: 'Accountancy AML Pack: One Practice',
      summary: 'Money laundering checks and Companies House identity verification, with the policies, registers and client letters to match.',
      price: '£149 once for one practice. £399 once for one firm licence, up to ten offices.',
      licence: 'One practice. Firm licence: up to ten offices.',
      inside: '12 parts, 81 pages, 6 Excel registers and 5 editable Word templates.',
      good: 'Practice risk assessment, client due diligence, ongoing monitoring and a sources and change log. There is no public free sample for this pack.',
      fine: 'General guidance and information, not legal advice. It does not replace your professional body\'s guidance.',
      primaryText: 'View the pack · £149',
      primaryUrl: 'https://payhip.com/b/sr0FG?' + U + '&utm_content=accountancy-pack',
      secondaryText: 'See all packs',
      secondaryUrl: 'index.html#packs'
    },
    {
      id: 'letting',
      base: '06-letting-agency',
      pickerName: 'Letting Agency Pack',
      pickerPrice: '£149 one branch',
      eyebrow: 'Letting · England only',
      title: 'Letting Agency Pack: One Branch',
      summary: 'The Renters\' Rights Act and the new register for landlords and rental properties in England, turned into steps, letters and trackers.',
      price: '£149 once for one branch. £399 once for a ten-branch licence.',
      licence: 'One branch. Ten-branch licence: up to ten branches. England only.',
      inside: '15 parts, 128 pages, 15 editable Word files and 3 Excel workbooks.',
      good: 'Register tracker and property compliance record, client letters, a chase-up sequence, staff briefing and compliance manual. There is no public free sample for this pack.',
      fine: 'General guidance, not legal advice. It does not replace advice on your own properties or client contracts.',
      primaryText: 'View the pack · £149',
      primaryUrl: 'https://payhip.com/b/05JsH?' + U + '&utm_content=letting-pack',
      secondaryText: 'See all packs',
      secondaryUrl: 'index.html#packs'
    }
  ];

  var currentPack = 0;
  var currentFormat = 'vertical';
  var video = document.getElementById('pack-video');
  var shell = document.getElementById('player-shell');
  var picker = document.getElementById('pack-picker');
  if (!video || !shell || !picker) return;

  var fields = {
    eyebrow: document.getElementById('pack-eyebrow'),
    title: document.getElementById('pack-title'),
    summary: document.getElementById('pack-summary'),
    price: document.getElementById('fact-price'),
    licence: document.getElementById('fact-licence'),
    inside: document.getElementById('fact-inside'),
    good: document.getElementById('fact-good'),
    fine: document.getElementById('pack-fine'),
    primary: document.getElementById('primary-cta'),
    secondary: document.getElementById('secondary-cta'),
    download: document.getElementById('download-video'),
    credit: document.getElementById('video-credit')
  };

  var formatButtons = Array.prototype.slice.call(document.querySelectorAll('[data-format]'));

  function posterFor(pack, format) {
    return 'images/video-posters/' + pack.base + '-' + format + '.jpg';
  }

  function videoFor(pack, format) {
    return 'videos/' + pack.base + '-' + format + '.mp4';
  }

  function buildPicker() {
    packs.forEach(function (pack, index) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pack-pick';
      button.setAttribute('data-index', String(index));
      button.setAttribute('aria-pressed', index === currentPack ? 'true' : 'false');

      var img = document.createElement('img');
      img.src = posterFor(pack, 'square');
      img.alt = '';
      img.width = 66;
      img.height = 66;

      var copy = document.createElement('span');
      copy.className = 'pick-copy';
      var num = document.createElement('span');
      num.className = 'pick-num';
      num.textContent = 'Video ' + (index < 10 ? '0' : '') + index;
      var name = document.createElement('span');
      name.className = 'pick-name';
      name.textContent = pack.pickerName;
      var price = document.createElement('span');
      price.className = 'pick-price';
      price.textContent = pack.pickerPrice;
      copy.appendChild(num);
      copy.appendChild(name);
      copy.appendChild(price);
      button.appendChild(img);
      button.appendChild(copy);
      button.addEventListener('click', function () {
        selectPack(index);
      });
      picker.appendChild(button);
    });
  }

  function updatePicker() {
    Array.prototype.forEach.call(picker.querySelectorAll('.pack-pick'), function (button, index) {
      var active = index === currentPack;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function updateFormatButtons() {
    formatButtons.forEach(function (button) {
      var active = button.getAttribute('data-format') === currentFormat;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function renderVideo() {
    var pack = packs[currentPack];
    var src = videoFor(pack, currentFormat);
    var wasPlaying = !video.paused && !video.ended;
    video.pause();
    video.setAttribute('poster', posterFor(pack, currentFormat));
    video.src = src;
    video.load();
    if (wasPlaying) {
      var playPromise = video.play();
      if (playPromise && playPromise.catch) playPromise.catch(function () {});
    }
    shell.classList.toggle('is-vertical', currentFormat === 'vertical');
    shell.classList.toggle('is-square', currentFormat === 'square');
    fields.download.href = src;
    fields.download.textContent = 'Download this video (' + currentFormat + ' MP4, 30 seconds)';
    fields.credit.textContent = 'Video ' + (currentPack < 10 ? '0' : '') + currentPack + ' of 06 · Music: "Calm Piano" by Alexander Blu (CC BY 4.0), orangefreesounds.com';
    updatePicker();
    updateFormatButtons();
  }

  function renderPack() {
    var pack = packs[currentPack];
    fields.eyebrow.textContent = pack.eyebrow;
    fields.title.textContent = pack.title;
    fields.summary.textContent = pack.summary;
    fields.price.textContent = pack.price;
    fields.licence.textContent = pack.licence;
    fields.inside.textContent = pack.inside;
    fields.good.textContent = pack.good;
    fields.fine.textContent = pack.fine;
    fields.primary.textContent = pack.primaryText;
    fields.primary.href = pack.primaryUrl;
    fields.secondary.textContent = pack.secondaryText;
    fields.secondary.href = pack.secondaryUrl;
    renderVideo();
  }

  function selectPack(index) {
    currentPack = index;
    renderPack();
  }

  formatButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      currentFormat = button.getAttribute('data-format');
      renderVideo();
    });
  });

  buildPicker();
  renderPack();
})();
