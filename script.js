// Smooth Scroll
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Plane Hover Effect (optional)
const planes = document.querySelectorAll('.plane');
planes.forEach(plane => {
    plane.addEventListener('mouseover', () => {
        plane.style.transform += ' rotate(10deg)';
    });
});
