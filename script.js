// API: https://official-joke-api.appspot.com/
const API_URL = 'https://official-joke-api.appspot.com/random_joke';

const jokeText = document.getElementById('joke-text');
const jokeType = document.getElementById('joke-type');
const getJokeBtn = document.getElementById('get-joke-btn');
const shareBtn = document.getElementById('share-btn');

let currentJoke = '';

// Fetch a random joke from the API
async function getRandomJoke() {
    try {
        // Disable button and show loading state
        getJokeBtn.disabled = true;
        getJokeBtn.classList.add('loading');
        jokeText.textContent = 'Loading...';

        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch joke');
        }

        const data = await response.json();

        // Format the joke
        let jokeContent = '';
        if (data.type === 'single') {
            jokeContent = data.joke;
        } else if (data.type === 'twopart') {
            jokeContent = `${data.setup}\n\n${data.delivery}`;
        }

        // Update the display
        jokeText.textContent = jokeContent;
        jokeType.textContent = `Type: ${data.type} | ${data.category || 'General'}`;
        currentJoke = jokeContent;

        // Re-enable button
        getJokeBtn.disabled = false;
        getJokeBtn.classList.remove('loading');

    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeText.textContent = 'Oops! Something went wrong. Please try again.';
        jokeType.textContent = '';
        getJokeBtn.disabled = false;
        getJokeBtn.classList.remove('loading');
    }
}

// Share the joke
function shareJoke() {
    if (!currentJoke) {
        alert('Get a joke first!');
        return;
    }

    const text = `Check out this joke: "${currentJoke}"`;

    // Check if Share API is available
    if (navigator.share) {
        navigator.share({
            title: 'Random Joke',
            text: text,
        }).catch(err => console.error('Error sharing:', err));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(text).then(() => {
            alert('Joke copied to clipboard!');
        }).catch(err => {
            alert('Could not copy joke. Please try again.');
        });
    }
}

// Event listeners
getJokeBtn.addEventListener('click', getRandomJoke);
shareBtn.addEventListener('click', shareJoke);

// Load a joke on page load
getRandomJoke();
