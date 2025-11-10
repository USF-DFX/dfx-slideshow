async function renderLabAssistants() {
	try {
		const response = await fetch('/assets/js/labAssistants.json');
		const data = await response.json();
		const container = document.querySelector('.office-pera');

		// Clear existing content
		container.innerHTML = '';

		// Create wrapper for all rows
		const wrapper = document.createElement('div');
		wrapper.className = 'rows-wrapper';

		// Group assistants into rows of 3
		for (let i = 0; i < data.labAssistants.length; i += 3) {
			const row = document.createElement('div');
			row.className = 'blog-active';
			row.style.display = 'flex';
			row.style.justifyContent = 'center';
			row.style.marginBottom = '30px'; // Add space between rows

			// Add up to 3 assistants per row
			for (let j = i; j < Math.min(i + 3, data.labAssistants.length); j++) {
				const assistant = data.labAssistants[j];
				const assistantHtml = createAssistantHtml(assistant);
				row.innerHTML += assistantHtml;
			}

			wrapper.appendChild(row);
		}

		container.appendChild(wrapper);
	} catch (error) {
		console.error('Error loading lab assistants:', error);
	}
}

function createAssistantHtml(assistant) {
	const linkStart = assistant.hasLink
		? `<a href="${assistant.link}" target="_blank">`
		: '<a href="#">';
	const linkEnd = '</a>';

	const imageHtml = `
        <div style="width: 270px; height: 360px; background-color: #f0f0f0;">
            <img src="${assistant.image}"
                alt="${assistant.name}"
                style="width: 100%; height: 100%; object-fit: cover;"
                onerror="this.style.display='none'"
            />
        </div>`;

	return `
        <div class="single-blogs" style="margin: 0 15px;">
            <div class="blog-img">
                ${imageHtml}
            </div>
            <div class="blogs-cap">
                <h3>${linkStart}${assistant.name}${linkEnd}</h3>
                <p style="color: #fff">
                    ${assistant.major}<br/>${assistant.position}<a href="#" class="link-1"></a>
                </p>
                <p></p>
            </div>
        </div>
    `;
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', renderLabAssistants);
