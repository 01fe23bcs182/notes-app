const noteForm = document.getElementById('noteForm');
const notesDiv = document.getElementById('notes');

const API_URL = 'http://localhost:3000/notes';

function fetchNotes() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      notesDiv.innerHTML = '';
      data.forEach(note => {
        const div = document.createElement('div');
        div.className = 'note';
        div.innerHTML = `<h3>${note.title}</h3><p>${note.content}</p>`;
        notesDiv.appendChild(div);
      });
    });
}

noteForm.addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  })
  .then(() => {
    document.getElementById('title').value = '';
    document.getElementById('content').value = '';
    fetchNotes();
  });
});

fetchNotes();
