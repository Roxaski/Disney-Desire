const recommendedArticles = document.querySelector('aside .content ul');
const asideContent = document.querySelector('aside .content');

// checks if recommended articles exist, this is done so that pages that don't have them don't needlessly fetch the json data
if(recommendedArticles) {
    fetch('../json/articles.json')
    .then(res => res.json())
    .then(data => {
        /*
            stores the value of the current article page pathname,
            using split to remove the ' / ' and pop to remove the last element of the array
        */
        let currentPage = window.location.pathname.split('/').pop();

        // filters the current article page using the pathname
        let filteredArticles = data.filter(article => {
            return article.href.split('/').pop() != currentPage;
        });

        // the for loop is using the Fisher-Yates shuffle
        for(let i = filteredArticles.length - 1; i > 0; i--) {
            // picks a random number from the filtered array
            let articleIndex = Math.floor(Math.random() * (i + 1));
            // stores the position of (i) from the filtered array
            let storedData = filteredArticles[i];
            // now the position of the index is equal to that of a random number in the filtered array
            filteredArticles[i] = filteredArticles[articleIndex];
            // then it's assigning the original value of (i) to the articleIndex position
            filteredArticles[articleIndex] = storedData;
        };

        // gets the first three articles from the filtered array
        let displayArticles = filteredArticles.slice(0, 3);

        // mapping out the data from the filtered array
        recommendedArticles.innerHTML = displayArticles.map(article => {
            return `
            <li>
                <a href="${article.href}">
                    <img loading="lazy" width="1920" height="1080" draggable="false"
                    src="${article.src}"
                    srcset="${article.srcset}"
                    sizes="${article.sizes}"
                    alt="${article.alt}">
                </a>

                <p>${article.name}</p>
            </li>
            `
        }).join(' '); // converts the array to a string
    })
    // catches any errors that may occur and displays them to the user
    .catch((err) => {
        asideContent.innerHTML = `
        <p class="error-message">
            📰 Unable to Display Articles
        </p>
        `
        console.error(err);
    });
};

const header = document.querySelector('header');
const aside = document.querySelector('aside');
const articleLinks = document.querySelectorAll('article a');
const articleImg = document.querySelectorAll('article img');
const lightboxImg = document.querySelector('.lightbox img');
const articleOverlay = document.querySelector('.article-overlay');

// keeps track of which image was clicked
let currentImg = 0;

// creates an array of the images within the article
const imgArr = Array.from(articleImg);

// sets the lightbox images src and alt
function setLightboxImg() {
    const img = imgArr[currentImg];
    
    lightboxImg.src = img.src;
    lightboxImg.srcset = img.srcset;
    lightboxImg.alt = img.alt;

    // toggles a class depending on the natural height and width of the image to determine if it's a portrait img
    lightboxImg.classList.toggle('portrait', img.naturalHeight > img.naturalWidth);
};

// disables everything inside the header and articles while the lightbox is open
function focusLoops(focused) {
    header.inert = focused;

    articleImg.forEach(img => {
        img.inert = focused;
    });

    articleLinks.forEach(anchor => {
        anchor.inert = focused;
    });

    if(aside) {
        aside.inert = focused;
    };
};

function openLightBox(img) {
    document.body.classList.add('lightbox-no-scroll');

    // stores the value of the current image that was clicked on from the array
    currentImg = imgArr.indexOf(img);

    setLightboxImg();
    
    articleOverlay.classList.add('active');
    lightboxImg.classList.add('active');

    focusLoops(true);
};

function closeLightbox () {
    focusLoops(false);

    document.body.classList.remove('lightbox-no-scroll');
    articleOverlay.classList.remove('active');
    lightboxImg.style.transform = '';
    lightboxImg.classList.remove('active');
    lightboxImg.removeAttribute('srcset');
    lightboxImg.removeAttribute('src');
    lightboxImg.removeAttribute('alt');

    // checks if the user has a pointer device and if so then it adds focus onto the last image that it was on
    if (window.matchMedia('(hover: hover)').matches) {
        const img = imgArr[currentImg];
        img.focus();
    };
};

articleImg.forEach(img => {
    img.addEventListener('click', () => {
        openLightBox(img);
    });
});

articleOverlay.addEventListener('click', () => {
    closeLightbox();
});

articleImg.forEach(img => {
    img.addEventListener('keydown', (e) => {
        if(e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightBox(img);
        };
    });
});

window.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightboxImg.classList.contains('active')) {
        closeLightbox();
    };
});