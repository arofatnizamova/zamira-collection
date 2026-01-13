$(document).ready(function () {
    $('.slick-slider').each(function () {
        let slider = $(this);
        let options = {
            prevArrow: slider.parent().find('.slider-prev'),
            nextArrow: slider.parent().find('.slider-next'),
            infinite: true,
            autoplay: false,
        }
        let extraOptions = {}
        if (slider.hasClass('collection')) {
            extraOptions = {
                slidesToShow: 4,
                slidesToScroll: 1,
                centerMode: false,
                arrows: true,
                autoplay: true,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                            slidesToShow: 2.5,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 1.7,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1.3,
                            slidesToScroll: 1,
                        }
                    },
                    {
                        breakpoint: 576,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                        }
                    },
                ]
            }
        }
        slider.slick($.extend({}, extraOptions, options));
    })
    AOS.init({
        duration: 700,
    }
    );

    // const lightbox = GLightbox({
    //     selector: '.glightbox',
    //     loop: true,
    //     zoomable: true,
    //     touchNavigation: true
    // });
    const thumbsSwiper = new Swiper(".swiper-thumbs", {
        loop: true,
        spaceBetween: 10,
        slidesPerView: 3, // по умолчанию 4
        freeMode: true,
        watchSlidesProgress: true,

        // Адаптив
        breakpoints: {
            0: {
                slidesPerView: 3, // на мобильных 3
            },
            769: {
                slidesPerView: 3, // на десктопе 4
            },
        },
    });

    // Основной слайдер
    const mainSwiper = new Swiper(".swiper-main", {
        loop: true,
        spaceBetween: 10,
        thumbs: {
            swiper: thumbsSwiper,
        },
    });


})

