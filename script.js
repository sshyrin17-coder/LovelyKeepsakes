import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, doc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your unique Firebase configuration from Step 2
const firebaseConfig = {
  apiKey: "AIzaSyDipv6MQQbe7XoL0iZ02EuELiDhu1CZB24",
  authDomain: "lovely-keepsakes.firebaseapp.com",
  projectId: "lovely-keepsakes",
  storageBucket: "lovely-keepsakes.firebasestorage.app",
  messagingSenderId: "282985947205",
  appId: "1:282985947205:web:307bafbf04516d7d36032c",
  measurementId: "G-CX6436PWVY"
};

// Initialize Firebase & Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- CREATE FEATURE ---
document.getElementById('btnCreate').addEventListener('click', async () => {
    const title = document.getElementById('capTitle').value;
    const date = document.getElementById('capDate').value;

    if (title && date) {
        await addDoc(collection(db, "capsules"), {
            title: title,
            unlockDate: date,
            createdAt: new Date()
        });
        alert("A new keepsake has been sealed! 🎀");
        document.getElementById('capTitle').value = ""; // Clear inputs
    } else {
        alert("Please fill in all the secrets!");
    }
});

// --- READ FEATURE (Real-time) ---
onSnapshot(query(collection(db, "capsules")), (snapshot) => {
    const grid = document.getElementById('capsuleGrid');
    grid.innerHTML = ""; 

    snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const id = docSnap.id;
        
        // Logic to check if the date has passed
        const now = new Date();
        const unlockDate = new Date(data.unlockDate);
        const isLocked = now < unlockDate;

        const card = document.createElement('div');
        card.className = `card ${isLocked ? 'locked' : 'unlocked'}`;
        card.innerHTML = `
            <h3>${data.title}</h3>
            <p>${isLocked ? "🔒 Locked until" : "🔓 Available since"}</p>
            <small>${data.unlockDate}</small>
            <div style="margin-top: 15px;">
                <button onclick="renameKeepsake('${id}')">Edit</button>
                <button class="btn-delete" onclick="discardKeepsake('${id}')">Discard</button>
            </div>
        `;
        grid.appendChild(card);
    });
});

// --- UPDATE FEATURE ---
window.renameKeepsake = async (id) => {
    const newName = prompt("What would you like to rename this keepsake? 🎀");
    if (newName) {
        await updateDoc(doc(db, "capsules", id), { title: newName });
    }
};

// --- DELETE FEATURE ---
window.discardKeepsake = async (id) => {
    if (confirm("Are you sure you want to discard this memory forever?")) {
        await deleteDoc(doc(db, "capsules", id));
    }
};