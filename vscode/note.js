let notes = JSON.parse(localStorage.getItem('notes')) || [];


const noteForm = document.getElementById('noteForm');
const noteTitle  = document.getElementById('noteTitle'); 
const noteContent= document.getElementById('noteContent'); 
const notesList = document.getElementById('notesList');

noteForm.addEventListener('submit', (e) =>{
    e.preventDefault();

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
      
    if(!title || !content){
        alert('please fill both title and content');
        return;
    }
    const note = 
    {
        id:Date.now(),
        title,
        content
    };
    const existingNoteIndex = notes.findIndex((n) => n.id === note.id);

    if(existingNoteIndex !== -1)
    {
        notes[existingNoteIndex] = note
    }
    else{
        notes.push(note);
    }


    saveNotes();
    updateUI()
        noteForm.reset();
        
});

function updateUI()
{     

    notesList.innerHTML = '';
    notes.forEach((note) => 
        {

         const noteItem = document.createElement('li');
    noteItem.classList.add('note-item');

    noteItem.innerHTML =
    `
    <div>
        <h3>${note.title}</h3>
        <p>${note.content}</p>
    </div>

    <div class="notes-action">
        <button  class="edit-btn" onclick="editNote(${note.id})">Edit</button>
        <button  class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
        </div>
      `;
    
      notesList.appendChild(noteItem);
    });

   
}

function editNote(id)
{
    const note = notes.find((n) => n.id === id);
    
    if(note)
    {
        noteTitle.value = note.title;
        noteContent.value = note.content;
        deleteNote(id);
    }
}

function deleteNote(id)
{
    notes = notes.filter((note) => note.id !== id);
    updateUI();
    saveNotes();
}
function saveNotes()
{
    localStorage.setItem('notes', JSON.stringify(notes));
}
updateUI();
