(function(){
  document.getElementById('year')?.textContent = new Date().getFullYear();
  document.getElementById('year-2')?.textContent = new Date().getFullYear();
  document.getElementById('year-3')?.textContent = new Date().getFullYear();

  document.querySelectorAll('.menu-toggle').forEach(btn => {
    btn.addEventListener('click', ()=>{
      const nav = btn.parentElement.querySelector('.main-nav');
      if(!nav) return;
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  const quoteEl = document.getElementById('quote');
  const loadQuoteBtn = document.getElementById('load-quote');
  loadQuoteBtn?.addEventListener('click', async ()=>{
    try{
      loadQuoteBtn.disabled = true; loadQuoteBtn.textContent = 'Cargando...';
      const res = await fetch('https://zenquotes.io/api/quotes');
      if(!res.ok) throw new Error('Error al obtener la cita');
      const data = await res.json();
      quoteEl.textContent = `"${data.content}" — ${data.author}`;
    }catch(err){
      quoteEl.textContent = 'No se pudo cargar la cita.';
      console.error(err);
    }finally{ loadQuoteBtn.disabled = false; loadQuoteBtn.textContent = 'Cargar cita'; }
  });

  const dogImg = document.getElementById('dog-img');
  const loadDogBtn = document.getElementById('load-dog');
  loadDogBtn?.addEventListener('click', async ()=>{
    try{
      loadDogBtn.disabled = true; loadDogBtn.textContent = 'Cargando...';
      const res = await fetch('https://jsonplaceholder.typicode.com/photos');
      if(!res.ok) throw new Error('Error al obtener la imagen');
      const data = await res.json();
      dogImg.src = data.message;
      dogImg.alt = 'Perro aleatorio';
    }catch(err){
      dogImg.alt = 'No se pudo cargar imagen';
      console.error(err);
    }finally{ loadDogBtn.disabled = false; loadDogBtn.textContent = 'Cargar imagen'; }
  });

  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoListEl = document.getElementById('todo-list');
  const TODO_KEY = 'misitio_todos_v1';

  function renderTodos(){
    const todos = JSON.parse(localStorage.getItem(TODO_KEY) || '[]');
    todoListEl.innerHTML = '';
    todos.forEach((t, idx)=>{
      const li = document.createElement('li');
      li.textContent = t;
      const btn = document.createElement('button');
      btn.textContent = 'Eliminar';
      btn.addEventListener('click', ()=>{ todos.splice(idx,1); localStorage.setItem(TODO_KEY, JSON.stringify(todos)); renderTodos(); });
      li.appendChild(btn);
      todoListEl.appendChild(li);
    });
  }
  renderTodos();
  todoForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const val = todoInput.value.trim();
    if(!val) return;
    const todos = JSON.parse(localStorage.getItem(TODO_KEY) || '[]');
    todos.push(val);
    localStorage.setItem(TODO_KEY, JSON.stringify(todos));
    todoInput.value = '';
    renderTodos();
  });

})();