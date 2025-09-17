let inputData = "";
let page = 1;
let form = document.querySelector("form");
async function searchImages() {

	let inputData = document.getElementById('searchInput').value;
	const apiKey = "rciUfZDmffc8CMx0LmdQJa512HqRUoFl8ohDTsep50johxoM3HfdQkd1";
	const url = `https://api.pexels.com/v1/search?query=${inputData}&per_page=12&page=${page}`;

	const response = await fetch(url, {
		headers: {
			Authorization: apiKey
		}
	});
	const data = await response.json();
	console.log(data);
	const resulstDiv = document.getElementById('resultsDiv');
	if (page === 1) {
		resultsDiv.innerHTML = "";
	}
	let index = 0;
	data.photos.forEach(photo => {
		const eachDiv = document.createElement("div");
		const img = document.createElement("img");
		const photographerDiv = document.createElement("div");
		eachDiv.className = "each-image each-image-" + page + index;
		photographerDiv.className = "photographer";
		resultsDiv.appendChild(eachDiv);

		img.src = photo.src.medium;
		eachDiv.appendChild(img);

		const photoURL = photo.url;
		let slug = photoURL.split("/").filter(Boolean).pop(); // Get last part of URL (remove trailing slash if any)
		slug = slug.replace(/\d+/g, ""); //Remove numbers
		slug = slug.replace(/-+$/, ""); //Remove extra dashes
		let title = slug.replace(/-/g, " "); //Replace dashes with spaces
		title = title.replace(/\b\w/g, char => char.toUpperCase()); //Capitalize each word
		console.log(title);

		photographerDiv.innerHTML = `<h3>${title}</h3><h4><a href="${photo.photographer_url}" target="_blank"><i class="fa-solid fa-circle-user"></i></a> ${photo.photographer}</h4>`;
		eachDiv.appendChild(photographerDiv);

		index++;
	});
	page++;

	if (page > 1) {
		document.getElementById('show-more-button').style.display = "block";
	}
	console.log(url);

}

form.addEventListener("submit", (event) => {
	event.preventDefault();
	page = 1;
	searchImages();
});
document.getElementById('show-more-button').addEventListener("click", () => {
	searchImages();
});