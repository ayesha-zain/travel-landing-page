const communityBtn = document.getElementById('community-btn');
const backBtn = document.getElementById('back-to-home');
const travelPage = document.getElementById('travel-content');
const explorePage = document.getElementById('explore-content');
const footer = document.querySelector('.footer');


communityBtn.addEventListener('click', function() {
    travelPage.style.display = 'none';
    footer.style.display = 'none';
    explorePage.style.display = 'block'; 
    window.scrollTo(0, 0);
});

backBtn.addEventListener('click', function() {
    explorePage.style.display = 'none';
    travelPage.style.display = 'block';
    footer.style.display = 'block';
    window.scrollTo(0, 0);
});
