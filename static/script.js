async function setMood(mood) {
    // Change the background theme
    document.body.className = mood;

    try {
        const response = await fetch("/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ mood: mood })
        });

        if (!response.ok) {
            console.error("Error saving mood:", response.statusText);
            alert("Could not save mood (check console).");
            return;
        }

        alert("Mood saved!");
    } catch (err) {
        console.error("Network error while saving mood:", err);
        alert("Network error while saving mood (check console).");
    }
}

async function loadStats() {
    const statsDiv = document.getElementById("stats");
    statsDiv.innerHTML = "<h3>Loading history...</h3>";

    try {
        const response = await fetch("/moods");

        if (!response.ok) {
            console.error("Error loading moods:", response.statusText);
            statsDiv.innerHTML = "<p>Could not load history (check console).</p>";
            return;
        }

        const data = await response.json();

        if (!data.length) {
            statsDiv.innerHTML = "<p>No moods saved yet. Try clicking one above!</p>";
            return;
        }

        statsDiv.innerHTML = "<h3>History:</h3>";
        data.forEach(entry => {
            statsDiv.innerHTML += `<p>${entry.timestamp} — ${entry.mood}</p>`;
        });
    } catch (err) {
        console.error("Network error while loading moods:", err);
        statsDiv.innerHTML = "<p>Network error while loading history (check console).</p>";
    }
}
