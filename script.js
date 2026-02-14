// script.js
import { db } from "./config.js";
import { ref, push } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const form = document.getElementById("quizForm");

form.addEventListener("submit", function(e){
    e.preventDefault(); // prevent page reload

    let score = 0;

    const answers = {
        q1:"2",
        q2:"1",
        q3:"0",
        q4:"1",
        q5:"1",
        q6:"2",
        q7:"0",
        q8:"0",
        q9:"0",
        q10:"1"
    };

    for(let q in answers){
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if(selected && selected.value === answers[q]){
            score++;
        }
    }

    // Save score locally
    localStorage.setItem("score", score);
    localStorage.setItem("total", 10);

    // Save to Firebase
    push(ref(db, "results"), {
        score: score,
        total: 10,
        date: new Date().toLocaleString()
    });

    // Redirect to result page
    window.location.href = "result.html";
});