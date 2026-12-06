// @license magnet:?xt=urn:btih:0b31508aeb0634b347b8270c7bee4d411b5d4109&dn=agpl-3.0.txt AGPL-3.0
//
// Bandatos site (menu.js) is free software: you can redistribute it and/or modify it under the
// terms of the GNU Affero General Public License as published by the Free
// Software Foundation, either version 3 of the License, or (at your option)
// any later version.
//
// @license-end
(function () {
  'use strict';
  var nav = document.querySelector('.site-nav');
  var boton = nav && nav.querySelector('.nav-toggle');
  if (!nav || !boton) return;
  nav.classList.add('nav-js');
  boton.addEventListener('click', function () {
    var abierto = boton.getAttribute('aria-expanded') !== 'true';
    boton.setAttribute('aria-expanded', String(abierto));
    nav.classList.toggle('nav-abierto', abierto);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('nav-abierto')) { boton.click(); boton.focus(); }
  });
})();
