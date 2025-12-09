// app.js

// Import storage functions 
import { getStoredNotes, saveStoredNotes } from './storage.js';

// DOM Elements
const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');

// State: Load notes immediately on refresh 
let notes = getStoredNotes();

// Function to render the list
const renderNotes = () => {
    notesList.innerHTML = ''; // Clear current list
    
    notes.forEach((note, index) => {
        const li = document.createElement('li');
        li.textContent = note;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.dataset.index = index; // Store index for delegation
        
        li.appendChild(deleteBtn);
        notesList.appendChild(li);
    });
};

// Add Note Functionality 
addBtn.addEventListener('click', () => {
    const text = noteInput.value.trim();
    if (text) {
        notes.push(text);
        saveStoredNotes(notes); // Save to storage
        renderNotes();          // Update UI
        noteInput.value = '';
    }
});

// Delete Feature with EVENT DELEGATION
// We attach the click event to the parent <ul>, not individual buttons
notesList.addEventListener('click', (e) => {
    // Check if the clicked element is a delete button
    if (e.target.classList.contains('delete-btn')) {
        const index = e.target.dataset.index;
        
        notes.splice(index, 1); // Remove from array
        saveStoredNotes(notes); // Sync with storage
        renderNotes();          // Re-render
    }
});

// Initial Render
renderNotes();