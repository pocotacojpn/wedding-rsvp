// Music Player Logic
    // const musicPlayer = document.getElementById('musicPlayer');
    // const bgMusic = document.getElementById('bgMusic');
    // const musicText = document.getElementById('musicText');
    // const playIcon = document.getElementById('playIcon');
    // let isPlaying = false;

    // musicPlayer.addEventListener('click', function() {
    //   if (!isPlaying) {
    //     bgMusic.play().then(() => {
    //       isPlaying = true;
    //       musicText.innerText = "Pause Music";
    //       playIcon.innerText = "⏸️";
    //     }).catch(error => {
    //       console.log("Playback blocked:", error);
    //     });
    //   } else {
    //     bgMusic.pause();
    //     isPlaying = false;
    //     musicText.innerText = "Play Music";
    //     playIcon.innerText = "🎵";
    //   }
    // });

    // Fade out the welcome screen and reveal the main content and play audio
    const enterButton = document.getElementById("enterButton");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const mainContent = document.getElementById("mainContent");
    const bgMusic = document.getElementById("bgMusic");
    
    enterButton.addEventListener("click", function() {
        // Play background music when button is clicked
        bgMusic.volume = 0.8;       // Maximum volume (70%)
        bgMusic.currentTime = 1;   // Start playing at 1 second(s)
        bgMusic.play().catch(function(error) {
            console.log("Audio playback failed:", error);
        });
        
        // Fade out button
        enterButton.classList.add("fade-out");
    
        // Fade out welcome screen after button animation
        setTimeout(function() {
            welcomeScreen.classList.add("fade-out");
    
            // Fade in main content
            mainContent.classList.add("show");
    
            // Remove welcome screen after animation
            setTimeout(function() {
                welcomeScreen.style.display = "none";
            }, 1000);
        }, 800);
    });

    // Hide RSVP form and display wedding thank-you message
    const formContainer = document.getElementById('rsvpFormContainer');
    const thankYouMessage = document.getElementById('thankYouMessage');
    function showThankYouMessage(payload) {
        if (payload.attending === "Yes") {
            thankYouMessage.innerHTML = `
                <h1>Thank You! ♡</h1>
                <p>We can't wait to see you there and celebrate our special day together!</p>
                <p>Your presence will make our celebration even more meaningful.</p>
                <p>With Love, ♡</p>`;
        } else {
            thankYouMessage.innerHTML = `
                <h1>Thank You for Letting Us Know.</h1>
                <p>We're sorry you won't be able to join us, but we truly appreciate your response.</p>
                <p>You'll be in our hearts as we celebrate our special day.</p>
                <p>With Love, ♡</p>`;
        }
        // Fade out RSVP form
        formContainer.classList.add("fade-out");
    
        // Hide form and reveal thank-you message
        setTimeout(function() {
            formContainer.style.display = "none";
            thankYouMessage.style.display = "block";
            thankYouMessage.classList.add("show");
        }, 800);
    }
    
    // REPLACE THIS WITH YOUR DEPLOYED GOOGLE APPS SCRIPT URL
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwuaxJir8ML0VCe-LEHDy2SxWCwOiFinlWRlNmdJS4abibpNTKrv1esqr_jHy5rIAdT/exec";

    const form = document.getElementById('rsvpForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusMessage = document.getElementById('statusMessage');

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      submitBtn.disabled = true;
      submitBtn.innerText = "Sending...";
      statusMessage.innerText = "";

      const attending = document.getElementById('attending').value;
      let noOfAttendees = document.getElementById('noOfAttendees').value;

      if (attending === "Yes" && noOfAttendees === "") {
        noOfAttendees = "1";
      }
      const payload = {
        name: document.getElementById('name').value,
        attending: attending,
        noOfAttendees: noOfAttendees
      };

      fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Bypasses CORS restrictions for Google Apps Script
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      .then(() => {
        statusMessage.style.color = "green";
        statusMessage.innerText = "Thank you! Your RSVP has been received.";
        form.reset();
        showThankYouMessage(payload);
      })
      .catch(error => {
        statusMessage.style.color = "red";
        statusMessage.innerText = "Something went wrong. Please try again.";
        console.error('Error:', error);
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = "Send RSVP";
      });

    });

   // Function to load external HTML files into a target element
    function loadSection(file, targetId) {
        fetch(file)
            .then(response => {
                if (!response.ok) throw new Error(`Could not load ${file}`);
                return response.text();
            })
            .then(html => {
                document.getElementById(targetId).innerHTML = html;
            })
            .catch(error => console.error('Error:', error));
    }
    
    // Load your separate section files when the page loads
    loadSection('pages/page2.html', 'page2-placeholder');
    loadSection('pages/rsvp-form.html', 'rsvp-placeholder');

    // Toggle attendee count visibility based on RSVP selection.
    const attending = document.getElementById("attending");
    const attendeesGroup = document.getElementById("attendeesGroup");
    const noOfAttendees = document.getElementById("noOfAttendees");
    
    function toggleAttendees() {
        if (attending.value === "Yes") {
            attendeesGroup.style.display = "block";
        } else {
            attendeesGroup.style.display = "none";
            noOfAttendees.value = "";
        }
    }
    attending.addEventListener("change", toggleAttendees);
    toggleAttendees();
