// storage.js

const STORAGE_KEY = 'exam_notes_data';

// Export function to get data 
export const getStoredNotes = () => {
    const notes = localStorage.getItem(STORAGE_KEY);
    return notes ? JSON.parse(notes) : [];
};

// Export function to save data 
export const saveStoredNotes = (notes) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
};