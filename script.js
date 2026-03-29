document.addEventListener('DOMContentLoaded', () => {

  // Auto-highlight active navigation link
  const currentPath = window.location.pathname.split('/').pop() || 'index2.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // 0. Home Page: Rotating Quotes
  const quoteText = document.getElementById('quote-text');
  const quoteAuthor = document.getElementById('quote-author');
  
  if (quoteText && quoteAuthor) {
    const quotes = [
      { text: "It's not a bug. It's an undocumented feature.", author: "- Anonymous Developer" },
      { text: "First, solve the problem. Then, write the code.", author: "- John Johnson" },
      { text: "Code is like humor. When you have to explain it, it’s bad.", author: "- Cory House" },
      { text: "Optimism is an occupational hazard of programming.", author: "- Kent Beck" },
      { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "- Thomas Edison" },
      { text: "Sleep is a configurable parameter. Unfortunately, it defaults to 4 hours.", author: "- Engineering Proverb" }
    ];
    let quoteIndex = 0;

    setInterval(() => {
      quoteText.style.opacity = 0;
      quoteAuthor.style.opacity = 0;
      
      setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteText.innerText = `"${quotes[quoteIndex].text}"`;
        quoteAuthor.innerText = quotes[quoteIndex].author;
        
        quoteText.style.opacity = 1;
        quoteAuthor.style.opacity = 1;
      }, 500); 
    }, 8000);
  }

  // 1. Rubber Duck Debugger (Life Edition)
  const duckBtn = document.getElementById('duck-btn');
  if (duckBtn) {
    const chatContainer = document.getElementById('chat-container');
    const duckInput = document.getElementById('duck-input');

    const duckResponses = [
      "Quack. Have you checked the logs?",
      "Have you tried turning it off and on again?",
      "Quack? (Are you sure that's a good idea?)",
      "It's okay, even senior devs google how to center a div.",
      "Squeak! (That sounds frustrating.)",
      "Is it a feature or a bug? In life, usually a feature.",
      "Quack, quack. Take a break, your brain is compiling.",
      "I'm just a duck, but I believe in you.",
      "Error 418: I'm a teapot. (Wait, I'm a duck.)"
    ];

    function addMessage(text, sender) {
      const msgDiv = document.createElement('div');
      msgDiv.classList.add('message', sender === 'user' ? 'user-msg' : 'duck-msg');
      
      if (sender === 'duck') {
        msgDiv.innerHTML = `🦆 <strong>Rubber Duck:</strong> ${text}`;
      } else {
        msgDiv.innerHTML = `💻 <strong>User:</strong> ${text}`;
      }
      
      chatContainer.appendChild(msgDiv);
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    function handleDuckChat() {
      const text = duckInput.value.trim();
      if (!text) return;
      
      addMessage(text, 'user');
      duckInput.value = '';

      setTimeout(() => {
        const response = duckResponses[Math.floor(Math.random() * duckResponses.length)];
        addMessage(response, 'duck');
      }, 800 + Math.random() * 1000);
    }

    duckBtn.addEventListener('click', handleDuckChat);
    duckInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleDuckChat();
    });
  }


  // 2. The "Graceful Degradation" Breathing Tool (4-7-8)
  const breatheBtn = document.getElementById('breathe-btn');
  if (breatheBtn) {
    const statusText = document.getElementById('breathing-status');
    const disc = document.getElementById('breathing-disc');
    let breathingInterval;

    breatheBtn.addEventListener('click', () => {
      if (breathingInterval) {
        clearInterval(breathingInterval);
        breathingInterval = null;
        breatheBtn.innerText = "Start Throttling";
        statusText.innerText = "CPU Throttling paused.";
        disc.style.transform = `scale(1)`;
        return;
      }
      
      breatheBtn.innerText = "Stop Throttling";
      runBreathingCycle();
    });

    function runBreathingCycle() {
      let phase = 0; 
      let timeLeft = 4;
      
      statusText.innerText = `Inhale... (${timeLeft}s)`;
      disc.style.transition = `transform 4s ease-out`;
      disc.style.transform = `scale(15)`; 

      breathingInterval = setInterval(() => {
        timeLeft--;

        if (timeLeft <= 0) {
          if (phase === 0) {
            phase = 1;
            timeLeft = 7;
            statusText.innerText = `Hold... (${timeLeft}s)`;
            disc.style.transition = `none`; 
          } else if (phase === 1) {
            phase = 2;
            timeLeft = 8;
            statusText.innerText = `Exhale... (${timeLeft}s)`;
            disc.style.transition = `transform 8s ease-in-out`;
            disc.style.transform = `scale(1)`; 
          } else if (phase === 2) {
            phase = 0;
            timeLeft = 4;
            statusText.innerText = `Inhale... (${timeLeft}s)`;
            disc.style.transition = `transform 4s ease-out`;
            disc.style.transform = `scale(15)`; 
          }
        } else {
          if (phase === 0) statusText.innerText = `Inhale... (${timeLeft}s)`;
          if (phase === 1) statusText.innerText = `Hold... (${timeLeft}s)`;
          if (phase === 2) statusText.innerText = `Exhale... (${timeLeft}s)`;
        }
      }, 1000);
    }
  }


  // 3. Compile Errors Rant Journal
  const rantBtn = document.getElementById('rant-btn');
  if (rantBtn) {
    const rantTextarea = document.getElementById('rant-input');
    
    rantBtn.addEventListener('click', () => {
      if (rantTextarea.value.trim() === '') {
        rantTextarea.classList.add('shake');
        setTimeout(() => rantTextarea.classList.remove('shake'), 400);
        return;
      }

      rantTextarea.classList.add('vanish');
      
      setTimeout(() => {
        rantTextarea.value = '';
        rantTextarea.classList.remove('vanish');
        const originalPlaceholder = rantTextarea.placeholder;
        rantTextarea.placeholder = "Successfully pushed to /dev/null! You are safe now.";
        setTimeout(() => {
          rantTextarea.placeholder = originalPlaceholder;
        }, 3000);
      }, 600);
    });
  }


  // 4. "404 Sleep Not Found" Tracker
  const checkboxes = document.querySelectorAll('.tracker-item input[type="checkbox"]');
  if (checkboxes.length > 0) {
    const achievement = document.getElementById('achievement');
    
    function updateTracker() {
      let checkedCount = 0;
      checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
      });

      if (checkedCount === checkboxes.length) {
        achievement.classList.add('visible');
      } else {
        achievement.classList.remove('visible');
      }
    }

    checkboxes.forEach(cb => {
      cb.addEventListener('change', updateTracker);
    });
  }

});
