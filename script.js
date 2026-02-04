import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, doc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your verified Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDipv6MQQbe7XoL0iZ02EuELiDhu1CZB24",
  authDomain: "lovely-keepsakes.firebaseapp.com",
  projectId: "lovely-keepsakes",
  storageBucket: "lovely-keepsakes.firebasestorage.app",
  messagingSenderId: "282985947205",
  appId: "1:282985947205:web:307bafbf04516d7d36032c",
  measurementId: "G-CX6436PWVY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Logic for Category Table Icons
const categoryIcons = {
    Personal: "💖",
    School: "🎓",
    Dreams: "✨",
    Travel: "✈️"
};

// --- CREATE (Adding data to Capsules table with a Category link) ---
document.getElementById('btnCreate').addEventListener('click', async () => {
    const title = document.getElementById('capTitle').value;
    const date = document.getElementById('capDate').value;
    const category = document.getElementById('capCategory').value;

    if (title && date) {
        await addDoc(collection(db, "capsules"), {
            title: title,
            unlockDate: date,
            category: category, 
            createdAt: new Date()
        });
        alert("Sealed with a bow! 🎀");
        document.getElementById('capTitle').value = "";
    } else {
        alert("Please fill in the details! ✨");
    }
});

// --- READ (Fetching data from both tables) ---
onSnapshot(query(collection(db, "capsules")), (snapshot) => {
    const grid = document.getElementById('capsuleGrid');
    grid.innerHTML = ""; 

    snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const id = docSnap.id;
        
        const now = new Date();
        const unlockDate = new Date(data.unlockDate);
        const isLocked = now < unlockDate;
        
        // If category is missing (old data), default to 🎀
        const icon = categoryIcons[data.category] || "🎀";

        const card = document.createElement('div');
        card.className = `card ${isLocked ? 'locked' : 'unlocked'}`;
        card.innerHTML = `
            <div class="category-tag">${icon} ${data.category || "Uncategorized"}</div>
            <h3>${data.title}</h3>
            <p>${isLocked ? "🔒 Locked" : "🔓 Available"}</p>
            <small>${data.unlockDate}</small>
            <div class="actions">
                <button onclick="rename('${id}')">Edit</button>
                <button class="btn-delete" onclick="discard('${id}')">Discard</button>
            </div>
        `;
        grid.appendChild(card);
    });
});

// --- UPDATE & DELETE ---
window.rename = async (id) => {
    const n = prompt("New name? 🎀");
    if (n) await updateDoc(doc(db, "capsules", id), { title: n });
};

window.discard = async (id) => {
    if (confirm("Discard forever?")) await deleteDoc(doc(db, "capsules", id));
};