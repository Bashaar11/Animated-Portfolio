///////////////////////////////// Cards Animations
// document.addEventListener("DOMContentLoaded", () => {
//     gsap.registerPlugin(ScrollTrigger);
//     const lenis = new Lenis();
//     lenis.on("scroll", ScrollTrigger.update);
//     gsap.ticker.add((time) => {
//         lenis.raf(time * 1000);
//     });
//     gsap.ticker.lagSmoothing(0);
//     const stickSection = document.querySelector(".steps");
//     const stickyHeight = window.innerHeight * 7;
//     const cards = document.querySelectorAll(".card");
//     const counterContainer = document.querySelector(".count-container");
//     const totalCards = cards.length;

//     ScrollTrigger.create({
//         trigger: stickSection,
//         start: "top top",
//         end: `+=${stickyHeight}px`,
//         pin: true,
//         pinSpacing: false, // 🔧 prevent pushing content
//         onUpdate: (self) => {
//             positionCards(self.progress);
//         }
//     });


//     const getRadius = () => {
//         return window.innerWidth < 900
//             ? window.innerWidth * 7.5
//             : window.innerWidth * 2.5;
//     };

//     const arcAngle = Math.PI * 0.4;
//     const startAngle = Math.PI / 2 - arcAngle / 2;

//     function positionCards(progress = 0) {
//         const radius = getRadius();
//         const totalTravel = 1 + totalCards / 7.5;
//         const adjustedProgress = (progress * totalTravel - 1) * 0.75;

//         cards.forEach((card, i) => {
//             const normalizedProgress = (totalCards - 1 - i) / totalCards;
//             const cardProgress = normalizedProgress + adjustedProgress;
//             const angle = startAngle + arcAngle * cardProgress;

//             const x = Math.cos(angle) * radius;
//             const y = Math.sin(angle) * radius;
//             const rotation = (angle - Math.PI / 2) * (180 / Math.PI);

//             gsap.set(card, {
//                 x: x,
//                 y: -y + radius,
//                 rotation: -rotation,
//                 transformOrigin: "center center"
//             });
//         });
//     };

//     positionCards(0);

//     let currentCardIndex = 0;

//     const options = {
//         root: null,
//         rootMargin: "0% 0%",
//         threshold: 0.5
//     };

//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//                 lastScrollY = window.scrollY;

//                 let cardIndex = Array.from(cards).indexOf(entry.target);

//                 currentCardIndex = cardIndex;

//                 const targetY = 130 - currentCardIndex * 150;

//                 gsap.to(counterContainer, {
//                     y: targetY,
//                     duration: 0.3,
//                     ease: "power1.out",
//                     overwrite: true,
//                 });
//             };
//         });
//     }, options);

//     cards.forEach((card) => {
//         observer.observe(card);
//     });

//     window.addEventListener("resize", () => positionCards(0));
// });

// // Make ScrollTrigger available for use in GSAP animations
// gsap.registerPlugin(ScrollTrigger);

// // Select the HTML elements needed for the animation
// const scrollSection = document.querySelectorAll(".scroll-section");

// scrollSection.forEach((section) => {
//     const wrapper = section.querySelector(".cards-wrapper");
//     const items = wrapper.querySelectorAll(".item");

//     // Initialize
//     let direction = null;

//     if (section.classList.contains("vertical-section")) {
//         direction = "vertical";
//     } else if (section.classList.contains("horizontal-section")) {
//         direction = "horizontal";
//     }

//     initScroll(section, items, direction);
// });

// function initScroll(section, items, direction) {
//     // Initial states
//     items.forEach((item, index) => {
//         if (index !== 0) {
//             direction == "horizontal"
//                 ? gsap.set(item, { xPercent: 100 })
//                 : gsap.set(item, { yPercent: 100 });
//         }
//     });

//     const timeline = gsap.timeline({
//         scrollTrigger: {
//             trigger: section,
//             start: "top top+=200", // ⬅ Waits for .revealer to be done
//             // end: () => `+=${items.length * 100}%`,
//             end: "top -200vh",
//             pin: true,
//             scrub: true,
//             pinSpacing: true,
//             invalidateOnRefresh: true,
//             markers: true,
//         },

//         defaults: { ease: "none" },
//     });

//     items.forEach((item, index) => {
//         timeline.to(item, {
//             scale: 0.9,
//             borderRadius: "10px",
//         });

//         direction == "horizontal"
//             ? timeline.to(
//                 items[index + 1],
//                 {
//                     xPercent: 0,
//                 },
//                 "<"
//             )
//             : timeline.to(
//                 items[index + 1],
//                 {
//                     yPercent: 0,
//                 },
//                 "<"
//             );
//     });
// }


///////////////////////////////// Hero Scroll Animations

ScrollTrigger.create({
    trigger: ".pinned",
    start: "top top",
    endTrigger: ".whitespace",
    end: "bottom top",
    pin: true,
    pinSpacing: false
});

ScrollTrigger.create({
    trigger: ".header-info",
    start: "top top",
    endTrigger: ".whitespace",
    end: "bottom top",
    pin: true,
    pinSpacing: false
});

ScrollTrigger.create({
    trigger: ".pinned",
    start: "top top",
    endTrigger: ".header-info",
    end: "bottom bottom",
    onUpdate: (self) => {
        const rotation = self.progress * 180;
        gsap.to(".revealer", { rotation });
    }
});

ScrollTrigger.create({
    trigger: ".pinned",
    start: "top top",
    endTrigger: ".header-info",
    end: "bottom bottom",
    onUpdate: (self) => {
        const progress = self.progress;
        const clipPath = `polygon(
        ${45 - 45 * progress}% ${0 + 0 * progress}%,
        ${55 + 45 * progress}% ${0 + 0 * progress}%,
        ${55 + 45 * progress}% ${100 - 0 * progress}%,
        ${45 - 45 * progress}% ${100 - 0 * progress}%
        )`;
        gsap.to(".revealer-1, .revealer-2", {
            clipPath: clipPath,
            ease: "none",
            duration: 0
        });
    }
});

ScrollTrigger.create({
    trigger: ".header-info",
    start: "top top",
    end: "bottom 50%",
    scrub: 1,
    onUpdate: (self) => {
        const progress = self.progress;
        const left = 35 + 15 * progress;
        gsap.to(".revealer", {
            left: `${left}%`,
            ease: "none",
            duration: 0
        });
    }
});

ScrollTrigger.create({
    trigger: ".whitespace",
    start: "top 50%",
    end: "bottom bottom",
    scrub: 1,
    onUpdate: (self) => {
        const scale = 1 + 13 * self.progress;
        gsap.to(".revealer", {
            scale: scale,
            ease: "none",
            duration: 0
        });
    }
});


///////////////////////////////// Hero Animations 

gsap.to(".row-1, .row-2", 1, {
    top: 0,
    ease: "power4.out",
    delay: .3,
    stagger: {
        amount: .5,
    },
});

gsap.to(".brand-name-box", 1, {
    left: "0%",
    ease: "power4.out",
    delay: 1.5
});

gsap.to(".brand-name .header .heading", .5, {
    left: "0%",
    ease: "power2.out",
    delay: 2
});

gsap.from(".text", 2, {
    scale: 0,
    ease: "power4.out",
    delay: 2
});

gsap.from(".text", 20, {
    rotation: 360,
    ease: Linear.easeNone,
    repeat: -1
});

gsap.to(".box", .1, {
    top: "100%",
    ease: "power4.out",
    delay: 2
});

gsap.from(".h-stripe", .5, {
    top: "300%",
    ease: "power4.out",
    delay: 1.7
});

gsap.from(".h-stripe span", .5, {
    transform: "translateY(60px)",
    ease: "power4.out",
    delay: 2.3
});

gsap.from(".line", 1, {
    width: "0%",
    ease: "power4.out",
    delay: 1.5
});

gsap.to(".marquee", 1, {
    bottom: "-59px",
    ease: "power4.out",
    delay: 1
});

gsap.to(".para", 1, {
    left: 0,
    ease: "power4.out",
    delay: 1.5,
    stagger: {
        amount: .5,
    },
});
























// Make ScrollTrigger available for use in GSAP animations
gsap.registerPlugin(ScrollTrigger);

// Select the HTML elements needed for the animation
const scrollSection = document.querySelectorAll(".scroll-section");

scrollSection.forEach((section) => {
  const wrapper = section.querySelector(".cards-wrapper");
  const items = wrapper.querySelectorAll(".item");

  // Initialize
  let direction = null;

  if (section.classList.contains("vertical-section")) {
    direction = "vertical";
  } else if (section.classList.contains("horizontal-section")) {
    direction = "horizontal";
  }

  initScroll(section, items, direction);
});

function initScroll(section, items, direction) {
  // Initial states
  items.forEach((item, index) => {
    if (index !== 0) {
      direction == "horizontal"
        ? gsap.set(item, { xPercent: 100 })
        : gsap.set(item, { yPercent: 100 });
    }
  });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: "top top",
      end: () => `+=${items.length * 100}%`,
      scrub: 1,
      invalidateOnRefresh: true,
      // markers: true,
    },
    defaults: { ease: "none" },
  });
  items.forEach((item, index) => {
    timeline.to(item, {
      scale: 0.9,
      borderRadius: "10px",
    });

    direction == "horizontal"
      ? timeline.to(
          items[index + 1],
          {
            xPercent: 0,
          },
          "<"
        )
      : timeline.to(
          items[index + 1],
          {
            yPercent: 0,
          },
          "<"
        );
  });
}
















new Swiper('.card-wrapper', {
    loop: true,
    spaceBetween: 30,
    // Pagination bullets
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true
    },
    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    // Responsive breakpoints
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});