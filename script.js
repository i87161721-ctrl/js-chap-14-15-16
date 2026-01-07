const outputScreen = document.getElementById('outputScreen');


VanillaTilt.init(document.querySelectorAll(".interactive-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.5,
});

function runTask(type) {
    outputScreen.innerHTML = `<span class="prompt">> Running task: ${type}...</span><br>`;
    
    setTimeout(() => {
        if (type === 'edu') {
            let edu = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
            outputScreen.innerHTML += `<span class="prompt">> Fetching educational qualifications:</span><br>`;
            edu.forEach((val, i) => outputScreen.innerHTML += `<span class="highlight-text">[${i+1}] ${val}</span><br>`);
        } 
        
        else if (type === 'score') {
            let names = ["Michael", "John", "Tony"];
            let marks = [320, 230, 480];
            outputScreen.innerHTML += `<span class="prompt">> Analyzing student performance:</span><br>`;
            names.forEach((n, i) => {
                let p = ((marks[i] / 500) * 100).toFixed(2); 
                outputScreen.innerHTML += `  <span class="prompt">USER:</span> ${n} <span class="prompt">| SCORE:</span> ${marks[i]} <span class="prompt">| PERCENTAGE:</span> <span class="highlight-text">${p}%</span><br>`;
            });
        }

        else if (type === 'color') {
            let colors = ["Red", "Green", "Blue"];
            outputScreen.innerHTML += `<span class="prompt">> Initial palette: [${colors.join(', ')}]</span><br>`;
            let newColorStart = prompt("Enter color to add at beginning:");
            if (newColorStart) colors.unshift(newColorStart);
            let newColorEnd = prompt("Enter color to add at end:");
            if (newColorEnd) colors.push(newColorEnd);
            outputScreen.innerHTML += `<span class="prompt">> Updated palette:</span> <span class="highlight-text">[${colors.join(', ')}]</span><br>`;
        }

        else if (type === 'city') {
            let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
            outputScreen.innerHTML += `<span class="prompt">> Original cities: ${cities.join(' | ')}</span><br>`;
            let selectedCities = cities.slice(2, 4); 
            outputScreen.innerHTML += `<span class="prompt">> Sliced data (index 2-4):</span> <span class="highlight-text">${selectedCities.join(' | ')}</span><br>`;
        }

        else if (type === 'flow') {
            let devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
            outputScreen.innerHTML += `<span class="prompt">> Processing device data flow...</span><br><br>`;
            
            outputScreen.innerHTML += `<span class="prompt">> [FIFO - Queue]:</span><br>`;
            devices.forEach((d, i) => outputScreen.innerHTML += `  <span class="highlight-text">OUT ${i+1}:</span> ${d}<br>`);

            outputScreen.innerHTML += `<br><span class="prompt">> [LIFO - Stack]:</span><br>`;
            let lifoDevices = [...devices].reverse(); // Create a reversed copy
            lifoDevices.forEach((d, i) => outputScreen.innerHTML += `  <span class="highlight-text">OUT ${i+1}:</span> ${d}<br>`);
        }
        outputScreen.innerHTML += `<br><span class="prompt">> Task completed.</span>`;
    }, 500); 
}