let image = document.querySelector('img');
let like = document.querySelector('#like');


image.addEventListener('dblclick', function() {
    like.style.opacity = 1;
    like.style.transform = 'translate(-50%, -50%) scale(1.5) rotate(0deg)';


    setTimeout(function() {
        like.style.transform = 'translate(-50%, -700%) scale(1) rotate(-60deg)';
    }, 900);
    
    setTimeout(function() {
        like.style.opacity = 0;
    }, 1000);

    setTimeout(function() {
        like.style.transform = 'translate(-50%, -50%) scale(0) rotate(0deg)';
    }, 1200);
    
});

