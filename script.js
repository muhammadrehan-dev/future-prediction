      document.addEventListener("DOMContentLoaded", function () {
        const daySelect = document.getElementById("day-select");
        const predictBtn = document.getElementById("predict-btn");
        const progressContainer = document.getElementById("progress-container");
        const progressBar = document.getElementById("progress");
        const progressText = document.getElementById("progress-text");
        const statusText = document.getElementById("status-text");
        const resultContainer = document.getElementById("result");
        const predictionText = document.getElementById("prediction-text");

        // Messages to display during progress
        const progressMessages = [
          { text: "Booting up prediction engine...", duration: 4000 },
          { text: "Initializing time portal ⏳", duration: 5000 },
          {
            text: "Synchronizing with the space-time continuum 🌌",
            duration: 7000,
          },
          { text: "Calling Tony Stark for assistance 🧠", duration: 5000 },
          { text: "Tony says 'Give me a moment...'", duration: 4500 },
          { text: "Tony Stark is consulting J.A.R.V.I.S 🤖", duration: 6500 },
          { text: "Decrypting the Mayan calendar 🗿", duration: 5500 },
          {
            text: "Cross-checking with Nostradamus' predictions 📜",
            duration: 6500,
          },

          {
            text: "Uploading consciousness to the quantum cloud ☁️",
            duration: 6500,
          },
          {
            text: "Running 1,048,576 simulations across parallel universes 🌐",
            duration: 8000,
          },
          { text: "Almost there... trust the multiverse 🤞", duration: 7500 },
          {
            text: "Finalizing prediction with cosmic precision ✨",
            duration: 5500,
          },
        ];

        predictBtn.addEventListener("click", function () {
          const selectedDay = daySelect.value;

          if (!selectedDay) {
            alert("Please select a day first!");
            return;
          }

          // Reset UI
          progressBar.style.width = "0%";
          progressText.textContent = "0%";
          statusText.textContent = progressMessages[0].text;
          resultContainer.style.display = "none";
          progressContainer.style.display = "block";
          predictBtn.disabled = true;

          // Start the prediction process
          simulatePrediction(selectedDay);
        });

        function simulatePrediction(selectedDay) {
          let progress = 0;
          let messageIndex = 0;

          // Function to update progress
          function updateProgress() {
            if (progress >= 100) {
              showResult(selectedDay);
              return;
            }

            // Calculate incremental progress based on current message
            const increment = 100 / (progressMessages.length * 2);
            progress = Math.min(progress + increment, 100);

            // Update progress bar
            progressBar.style.width = progress + "%";
            progressText.textContent = Math.round(progress) + "%";

            // Check if we need to move to next message
            const currentMessage = progressMessages[messageIndex];
            const progressPerMessage = 100 / progressMessages.length;
            const expectedProgress = (messageIndex + 1) * progressPerMessage;

            if (
              progress >= expectedProgress &&
              messageIndex < progressMessages.length - 1
            ) {
              messageIndex++;
              statusText.textContent = progressMessages[messageIndex].text;
              statusText.classList.add("highlight");
              setTimeout(() => {
                statusText.classList.remove("highlight");
              }, 1000);
            }

            // Schedule next update
            const delay = progressMessages[messageIndex].duration / 10;
            setTimeout(updateProgress, delay);
          }

          // Start the progress simulation
          updateProgress();
        }

        function showResult(selectedDay) {
          // Calculate tomorrow's day
          const days = [
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday",
            "sunday",
          ];
          const todayIndex = days.indexOf(selectedDay);
          const tomorrowIndex = (todayIndex + 1) % 7;
          const tomorrow = days[tomorrowIndex];

          // Format the result with capitalization
          const formattedTomorrow =
            tomorrow.charAt(0).toUpperCase() + tomorrow.slice(1);

          // Display the result
          predictionText.textContent = `Tomorrow is ${formattedTomorrow}!`;
          resultContainer.style.display = "block";
          predictBtn.disabled = false;

          // Scroll to result
          resultContainer.scrollIntoView({ behavior: "smooth" });
        }
      });