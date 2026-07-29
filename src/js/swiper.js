const previewSwiper = new Swiper(".preview-swiper", {

    slidesPerView: 1,

    spaceBetween: 24,

    navigation: {

        nextEl: ".preview-next",

        prevEl: ".preview-prev",

    },

    breakpoints: {

        1024: {

            slidesPerView: 2,

        }

    }

});