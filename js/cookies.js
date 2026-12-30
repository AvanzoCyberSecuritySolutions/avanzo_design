/* Cookie choices, matching avanzo.co.in.
   No analytics runs on this site yet. Any script added later must load only when
   localStorage "avz-consent" is "accepted". */
(function () {
    var KEY = 'avz-consent'; // "accepted" or "rejected"

    function read() {
        try {
            var v = localStorage.getItem(KEY);
            return v === 'accepted' || v === 'rejected' ? v : null;
        } catch (e) { return null; }
    }

    function close() {
        var el = document.getElementById('cookieBox');
        if (el) el.remove();
    }

    function save(choice) {
        try { localStorage.setItem(KEY, choice); } catch (e) { }
        close();
    }

    function open(showSettings) {
        close();
        var box = document.createElement('div');
        box.id = 'cookieBox';
        box.className = 'cookie-box';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-label', 'Cookie choices');
        box.innerHTML = showSettings
            ? '<p><strong>Essential cookies</strong> (always on): needed for the site to work and stay secure.</p>' +
              '<p><label><input type="checkbox" id="cookieAnalytics"> <strong>Analytics cookies</strong> (off until switched on): help us understand which pages are useful.</label></p>' +
              '<div class="cookie-actions"><button type="button" data-act="save">Save my choices</button></div>'
            : '<p>We use essential storage to run this website. With your permission, we would also like to use analytics cookies to understand how visitors use the site. <a href="https://avanzo.co.in/privacy-policy.html" target="_blank" rel="noopener">Privacy Policy</a></p>' +
              '<div class="cookie-actions"><button type="button" data-act="accept">Accept</button><button type="button" data-act="reject">Reject</button><button type="button" data-act="settings">Settings</button></div>';
        document.body.appendChild(box);
        var toggle = box.querySelector('#cookieAnalytics');
        if (toggle) toggle.checked = read() === 'accepted';
        box.addEventListener('click', function (e) {
            var act = e.target.getAttribute('data-act');
            if (act === 'accept') save('accepted');
            if (act === 'reject') save('rejected');
            if (act === 'settings') open(true);
            if (act === 'save') save(toggle.checked ? 'accepted' : 'rejected');
        });
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-cookie-open]')) open(true);
    });

    if (!read()) open(false);
})();
