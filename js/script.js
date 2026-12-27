var buttons = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.work-card');

buttons.forEach(function(button) {
    button.addEventListener('click', function() {

        buttons.forEach(function(btn) {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        var filter = button.getAttribute('data-filter');

        cards.forEach(function(card) {
           if (filter == 'all' || card.getAttribute('data-category') == filter) {
    card.classList.remove('hidden');
} else {
    card.classList.add('hidden');
}
        });

    });
});