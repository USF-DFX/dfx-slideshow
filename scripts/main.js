let data;
const container = document.getElementById('main-slideshow-container');

const response = await fetch('/scripts/slideshow.json');
const json = await response.json();

// Expand files based on count
let imageData = [];
json.forEach(item => {
	for (let i = 0; i < item.count; i++) {
		imageData.push(item.file);
	}
});

const numSlides = imageData.length;
let indices = [];
for (let i = 0; i < numSlides; i++) {
	indices.push(i);
}

// Shuffle the array using the Fisher-Yates algorithm
for (let i = indices.length - 1; i > 0; i--) {
	const j = Math.floor(Math.random() * (i + 1));
	[indices[i], indices[j]] = [indices[j], indices[i]]; // Swap elements
}

indices.forEach((index) => {
	const imageSource = imageData[index];
	const itemHtml = `<img class="carousel-image" src="${imageSource}" ></img>`;
	container.insertAdjacentHTML('beforeend', itemHtml);
});

// Initialize or refresh Owl Carousel here, after images are appended
$('#main-slideshow-container').owlCarousel({
	loop: true,
	autoplay: true,
	autoplayTimeout: 19000,
	items: 1,
});

setInterval(() => window.location.reload(), 3600000); // 3600000 milliseconds = 1 hour
