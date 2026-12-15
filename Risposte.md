1) In quale file e in quale riga vive lo stato, in ciascuna delle due versioni?
Vanilla JS: vive in src/main.js nella variabile globale let tasks = caricaStato() (riga 13).
React: vive nel componente radice src/App.jsx tramite l'hook const [tasks, setTasks] = useState(caricaStato) (riga 18), oltre che allo stato locale dell'input const [testo, setTesto] = useState("") in src/components/TodoInput.jsx (riga 5).

2) Quante volte compare render() nella versione Vanilla? E nella versione React, chi fa quel lavoro?
Vanilla JS: render() compare 5 volte in src/main.js
React: non esiste alcuna funzione render() chiamata manualmente. È React stesso a rieseguire il componente e aggiornare il DOM reale ogni volta che viene invocata la funzione di aggiornamento setTasks.

3) Come fa ciascuna versione a sapere su quale task hai cliccato?
Vanilla JS: usa un unico addEventListener("click", ...) sul contenitore <ul>; risale all'elemento tramite evento.target e closest("li"), legge l'attributo HTML dataset.id e lo converte in numero con Number(...).
React: ogni <TodoItem> ha già l'oggetto task in memoria e passa direttamente l'id alla funzione ricevuta via props tramite un'arrow function collegata all'evento: onClick={() => onToggle(task.id)} e onClick={() => onElimina(task.id)}.

4) Quali righe sono rimaste identiche nel passaggio da una versione all'altra?
- Le tre espressioni di manipolazione dell'array: [...tasks, { id: Date.now(), ... }] per aggiungere, tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t) per invertire lo stato e tasks.filter(t => t.id !== id) per eliminare.
- Il calcolo derivato dei task completati: tasks.filter(t => t.completed).length.
- L'intero foglio di stile CSS. 