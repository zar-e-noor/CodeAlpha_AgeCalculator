document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements
    const birthdateInput = document.getElementById('birthdate');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const copyBtn = document.getElementById('copyBtn');
    const themeBtn = document.getElementById('themeBtn');
    const loader = document.getElementById('loader');
    const resultContainer = document.getElementById('resultContainer');
    const yearsElement = document.getElementById('years');
    const monthsElement = document.getElementById('months');
    const daysElement = document.getElementById('days');
    const totalDaysElement = document.getElementById('totalDays');
    const funFactElement = document.getElementById('funFact');
    const errorMessage = document.getElementById('errorMessage');

    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    birthdateInput.setAttribute('max', today);

    // Age facts/quotes
    const ageFacts = [
        "Age is an issue of mind over matter. If you don't mind, it doesn't matter. - Mark Twain",
        "The longer I live, the more beautiful life becomes. - Frank Lloyd Wright",
        "You are never too old to set another goal or to dream a new dream. - C.S. Lewis",
        "With mirth and laughter let old wrinkles come. - William Shakespeare",
        "Age is simply the number of years the world has been enjoying you!",
        "The old believe everything; the middle-aged suspect everything; the young know everything. - Oscar Wilde",
        "Do not regret growing older. It is a privilege denied to many.",
        "The secret of staying young is to live honestly, eat slowly, and lie about your age. - Lucille Ball",
        "We don't stop playing because we grow old; we grow old because we stop playing. - George Bernard Shaw",
        "Age is opportunity no less than youth itself. - Henry Wadsworth Longfellow"
    ];

    // Theme toggle
    themeBtn.addEventListener('click', function () {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        themeBtn.textContent = isDarkMode ? '☀️' : '🌙';
        localStorage.setItem('darkMode', isDarkMode);
    });

    // Check for saved theme preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        themeBtn.textContent = '☀️';
    }

    // Calculate age
    calculateBtn.addEventListener('click', function () {
        const birthdate = new Date(birthdateInput.value);
        errorMessage.textContent = '';
        errorMessage.style.display = 'none';

        if (!birthdateInput.value || isNaN(birthdate.getTime())) {
            errorMessage.textContent = 'Please enter a valid date';
            errorMessage.style.display = 'block';
            return;
        }

        if (birthdate > new Date()) {
            errorMessage.textContent = '⛔ Birthdate cannot be in the future!';
            errorMessage.style.display = 'block';
            return;
        }

        loader.style.display = 'block';
        resultContainer.style.display = 'none';

        setTimeout(() => {
            calculateAge(birthdate);
            loader.style.display = 'none';
            resultContainer.style.display = 'block';
        }, 800);
    });

    // Reset form
    resetBtn.addEventListener('click', function () {
        birthdateInput.value = '';
        resultContainer.style.display = 'none';
        errorMessage.textContent = '';
        funFactElement.textContent = 'Ready to calculate your age!';
    });

    // Copy result
    copyBtn.addEventListener('click', function () {
        if (!resultContainer.style.display || resultContainer.style.display === 'none') {
            alert('No result to copy');
            return;
        }

        const years = yearsElement.textContent;
        const months = monthsElement.textContent;
        const days = daysElement.textContent;
        const totalDays = totalDaysElement.textContent.replace('Total days: ', '');
        const fact = funFactElement.textContent;

        const resultText = `My age is ${years} years, ${months} months, and ${days} days (${totalDays} total days). ${fact}`;

        navigator.clipboard.writeText(resultText).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        });
    });

    // Age calculation function
    function calculateAge(birthdate) {
        const today = new Date();
        let years = today.getFullYear() - birthdate.getFullYear();
        let months = today.getMonth() - birthdate.getMonth();
        let days = today.getDate() - birthdate.getDate();

        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        const timeDiff = today - birthdate;
        const totalDays = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

        yearsElement.textContent = years;
        monthsElement.textContent = months;
        daysElement.textContent = days;
        totalDaysElement.textContent = `Total days: ${totalDays.toLocaleString()}`;
        funFactElement.textContent = ageFacts[Math.floor(Math.random() * ageFacts.length)];
    }
});