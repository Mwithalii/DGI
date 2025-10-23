
// Removed unreliable resize JS in favor of responsive CSS.
// Added a tiny "Load more" demo that appends two more placeholder cards for demonstration.
// This will keep behavior deterministic and won't rely on window-sizing.
(function () {
    var moreBtn = document.getElementById('more');
    var list = document.getElementById('list');

    moreBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // Created two demo cards as placeholders
        for (var i = 0; i < 2; i++) {
            var card = document.createElement('article');
            card.className = 'card';
            card.tabIndex = 0;

            var img = document.createElement('img');

            // downloaded and used pexel images for nicer stock visuals
            img.src = './images/demo.jpg';
            img.alt = 'Visual extra image';

            var h3 = document.createElement('h3');
            h3.textContent = 'Extra Visual — Demo';

            var p = document.createElement('p');
            p.textContent = 'This is a demo item appended by the Load more button.';

            card.appendChild(img);
            card.appendChild(h3);
            card.appendChild(p);

            list.appendChild(card);
        }

        // small UX: disable button after one use to avoid spamming demo cards
        moreBtn.disabled = true;
        moreBtn.textContent = 'Loaded';
    });
})();
