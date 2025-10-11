//Bubble menu (mobile)
document.addEventListener('DOMContentLoaded', function() {
    const bubbleMenuBtn = document.getElementById('bubbleMenuBtn');
    const bubbleMenuOverlay = document.getElementById('bubbleMenuOverlay');
    const bubbleNavItems = document.querySelectorAll('.bubble-nav-item');
    let isMenuOpen = false;

    if (bubbleMenuBtn) {
        function toggleMenu() {
            isMenuOpen = !isMenuOpen;

            if (isMenuOpen) {
                bubbleMenuBtn.classList.add('open');
                bubbleMenuOverlay.style.display = 'flex';

                bubbleNavItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate-in');
                    }, index * 100 + 100);
                });

            } else {
                bubbleMenuBtn.classList.remove('open');
                bubbleNavItems.forEach(item => {
                    item.classList.remove('animate-in');
                });

                setTimeout(() => {
                    bubbleMenuOverlay.style.display = 'none';
                }, 300);
            }
        }

        bubbleMenuBtn.addEventListener('click', toggleMenu);

        bubbleMenuOverlay.addEventListener('click', function(e) {
            if (e.target === bubbleMenuOverlay) {
                toggleMenu();
            }
        });

        bubbleNavItems.forEach(item => {
            item.addEventListener('click', () => {
                if (isMenuOpen) {
                    toggleMenu();
                }
            });
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && isMenuOpen) {
                toggleMenu();
            }
        });

        const closeMenuBtn = document.getElementById('closeMenuBtn');
        if (closeMenuBtn) {
            closeMenuBtn.addEventListener('click', toggleMenu);
        }
    }
});


// FAQ dropdown menu
document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
        const faqItem = button.parentElement;

        faqItem.classList.toggle("active");
    });
});

// Search Bar
const searchBar = document.getElementById('searchBar');
const articles = document.querySelectorAll('.article-card');

searchBar.addEventListener('keyup', function() {
    const term = this.value.toLowerCase();

    articles.forEach(article => {
        const title = article.querySelector('.article-title').textContent.toLowerCase();
        const description = article.querySelector('.article-description').textContent.toLowerCase();

        if (title.includes(term) || description.includes(term)) {
            article.style.display = 'flex';
        } else {
            article.style.display = 'none';
        }
    });
});
