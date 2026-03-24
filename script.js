let score = 0;

function generateQuestion() {
  let n1 = Math.floor(Math.random()*5)+1;
  let d1 = Math.floor(Math.random()*5)+1;
  let n2 = Math.floor(Math.random()*5)+1;
  let d2 = Math.floor(Math.random()*5)+1;

  let question = `${n1}/${d1} ÷ ${n2}/${d2}`;
  document.getElementById("question").innerText = question;

  let correct = (n1/d1) / (n2/d2);

  let options = [
    correct,
    correct + 1,
    correct - 1,
    correct + 0.5
  ];

  shuffle(options);

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  options.forEach(opt => {
    let btn = document.createElement("button");
    btn.innerText = opt.toFixed(2);

    btn.onclick = () => {
      checkAnswer(opt, correct, btn);
    };

    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, correct, btn) {
  let result = document.getElementById("result");

  if (Math.abs(selected - correct) < 0.01) {
    result.innerText = "Correct!";
    btn.style.background = "#4CAF50";
    btn.style.color = "white";
    score++;

    // 🎉 Confetti only when correct
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

  } else {
    result.innerText = "Wrong!";
    btn.style.background = "#f44336";
    btn.style.color = "white";
  }

  document.getElementById("score").innerText = "Score: " + score;

  setTimeout(generateQuestion, 1000);
}

function shuffle(arr) {
  arr.sort(() => Math.random() - 0.5);
}

generateQuestion();
