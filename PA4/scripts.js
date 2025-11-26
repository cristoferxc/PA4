$(function(){
    const $slides = $('.banner .slides img');
    let current = 0;
    const total = $slides.length;
    $slides.hide().eq(0).show();
    setInterval(() => {
        current = (current + 1) % total;
        $slides.fadeOut(400).eq(current).fadeIn(600);
    }, 3500);
});