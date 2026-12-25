(function () {
  'use strict';

  var REGIONS = [
    { id: 'west-midlands', name: 'West Midlands', opens: '2026-12-15', deadline: '2027-03-14', duty: '2027-03-15' },
    { id: 'east-of-england', name: 'East of England', opens: '2027-01-15', deadline: '2027-04-14', duty: '2027-04-15' },
    { id: 'east-midlands', name: 'East Midlands', opens: '2027-02-15', deadline: '2027-05-14', duty: '2027-05-15' },
    { id: 'south-east', name: 'South East', opens: '2027-03-15', deadline: '2027-06-14', duty: '2027-06-15' },
    { id: 'yorkshire-and-the-humber', name: 'Yorkshire and the Humber', opens: '2027-04-15', deadline: '2027-07-14', duty: '2027-07-15' },
    { id: 'north-west', name: 'North West', opens: '2027-05-15', deadline: '2027-08-14', duty: '2027-08-15' },
    { id: 'north-east', name: 'North East', opens: '2027-06-15', deadline: '2027-09-14', duty: '2027-09-15' },
    { id: 'london', name: 'London', opens: '2027-07-15', deadline: '2027-10-14', duty: '2027-10-15' },
    { id: 'south-west', name: 'South West', opens: '2027-08-15', deadline: '2027-11-14', duty: '2027-11-15' }
  ];

  var GUIDANCE_URL = 'https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords';
  var DAY_MS = 86400000;

  var radios = document.querySelectorAll('input[name="region"]');
  var result = document.getElementById('checker-result');
  if (!radios.length || !result) return;

  var fallback = document.getElementById('checker-fallback');
  if (fallback) fallback.hidden = true;

  var rows = document.querySelectorAll('.regions-table tbody tr');
  var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function toUtc(iso) {
    var p = iso.split('-');
    return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function londonToday() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(new Date());
      var y, m, d, i;
      for (i = 0; i < parts.length; i++) {
        if (parts[i].type === 'year') y = Number(parts[i].value);
        if (parts[i].type === 'month') m = Number(parts[i].value);
        if (parts[i].type === 'day') d = Number(parts[i].value);
      }
      return Date.UTC(y, m - 1, d);
    } catch (err) {
      var now = new Date();
      return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    }
  }

  var dateFormat = null;
  try {
    dateFormat = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    });
  } catch (err2) {
    dateFormat = null;
  }

  function formatDate(iso) {
    var ms = toUtc(iso);
    if (dateFormat) return dateFormat.format(new Date(ms));
    var d = new Date(ms);
    return d.getUTCDate() + ' ' + months[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addDateRow(list, label, iso, suffix) {
    var row = el('div');
    row.appendChild(el('dt', '', label));
    var value = formatDate(iso);
    if (suffix) value += ', ' + suffix;
    row.appendChild(el('dd', '', value));
    list.appendChild(row);
  }

  function highlight(id) {
    var i, on;
    for (i = 0; i < rows.length; i++) {
      on = rows[i].getAttribute('data-region') === id;
      rows[i].classList.toggle('is-current', on);
    }
  }

  function checkedRegion() {
    var i;
    for (i = 0; i < radios.length; i++) {
      if (radios[i].checked) return radios[i].value;
    }
    return '';
  }

  function render() {
    var region = null;
    var i;
    var picked = checkedRegion();
    for (i = 0; i < REGIONS.length; i++) {
      if (REGIONS[i].id === picked) region = REGIONS[i];
    }
    highlight(picked);

    result.textContent = '';
    if (!region) {
      result.appendChild(el('p', 'checker-region', 'Your region'));
      result.appendChild(el('p', 'checker-intro', 'Choose a region to see when registration opens, the deadline and the days left.'));
      return;
    }

    var today = londonToday();
    var opens = toUtc(region.opens);
    var deadline = toUtc(region.deadline);
    var head;
    var rowsOut = [];
    var mode;
    var left;
    var untilOpen;

    if (today < opens) {
      untilOpen = Math.round((opens - today) / DAY_MS);
      mode = 'before';
      head = 'Opens in ' + untilOpen + (untilOpen === 1 ? ' day' : ' days');
      rowsOut.push(['Registration opens', region.opens, ''], ['Deadline', region.deadline, 'before midnight'], ['Legal duty starts', region.duty, '']);
    } else if (today <= deadline) {
      left = Math.round((deadline - today) / DAY_MS);
      mode = 'open';
      head = left === 0 ? 'Deadline is today' : left + (left === 1 ? ' day left' : ' days left');
      rowsOut.push(['Registration opened', region.opens, ''], ['Deadline', region.deadline, 'before midnight'], ['Legal duty starts', region.duty, '']);
    } else {
      mode = 'after';
      head = 'The legal duty has started';
      rowsOut.push(['Registration opened', region.opens, ''], ['Deadline was', region.deadline, ''], ['Legal duty started', region.duty, '']);
    }

    result.appendChild(el('p', 'checker-region', region.name));
    result.appendChild(el('p', 'checker-state', mode === 'before' ? 'Region not open yet' : (mode === 'open' ? 'Registration is open now' : 'Deadline passed')));
    result.appendChild(el('p', 'checker-big', head));

    var list = el('dl', 'checker-dates');
    for (i = 0; i < rowsOut.length; i++) addDateRow(list, rowsOut[i][0], rowsOut[i][1], rowsOut[i][2]);
    result.appendChild(list);

    var next = el('p', 'checker-next');
    if (mode === 'before') {
      next.textContent = 'You can register before your region opens. The deadline is the last day to register for this region.';
    } else if (mode === 'open') {
      next.textContent = left === 0 ? 'Register before midnight tonight.' : 'Register before midnight on ' + formatDate(region.deadline) + '.';
    } else {
      next.appendChild(document.createTextNode('If you have not registered, read the '));
      var link = el('a', '', 'GOV.UK guidance');
      link.href = GUIDANCE_URL;
      next.appendChild(link);
      next.appendChild(document.createTextNode(' and register as soon as you can.'));
    }
    result.appendChild(next);
  }

  for (var r = 0; r < radios.length; r++) {
    radios[r].addEventListener('change', render);
  }
  render();
})();
