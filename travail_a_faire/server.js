const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.listen(PORT, () => console.log(`Serveur en cours d'exécution sur
http://localhost:${PORT}`));
let tasks = [
{ id: 1, title: 'Apprendre Express', done: false },
{ id: 2, title: 'Créer une application de démonstration', done: false },
];
app.get('/tasks', (req, res) => { res.render('tasks', { tasks }); });
app.get('/', (req, res) => {
  res.render('index', { user: 'Sayf' }); 
});
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'À propos',
    description: "Ce projet est une démonstration Express.js et EJS faite pour apprendre les bases."
  });
});
app.get('/contact', (req, res) => {
  res.render('contact', { email: "sayfmhj@gmail.com" });
});




// GET toutes les tâches
app.get('/api/tasks', (req, res) => res.json(tasks));
// Envoi d'une nouvelle tâche POST :
app.post('/api/tasks', (req, res) => {
  const title = req.body.title;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Le titre de la tâche est obligatoire." });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    done: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

//get une tâche spécifique
app.get('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
});
//delete supprime une tâche
app.delete('/api/tasks/:id', (req, res) => { const taskId = parseInt(req.params.id);
tasks = tasks.filter(task => task.id !== taskId);
res.status(204).end();
} );
//put modifie toute la tâche
app.put('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    task.title = req.body.title;
    task.done = req.body.done;

    res.json(task);
}); 


//patch modifie seulement done
app.patch('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.done !== undefined) task.done = req.body.done;

    res.json(task);
});

