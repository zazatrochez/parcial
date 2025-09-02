import { useState } from 'react';

export default function TodoApp() {
  // Estado para almacenar la lista de tareas
  const [tasks, setTasks] = useState([]);
  
  // Estado para el input de nueva tarea
  const [newTask, setNewTask] = useState('');
  
  // Estado para controlar qué tarea se está editando
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Calcular estadísticas
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.filter(task => !task.completed).length;

  // Función para agregar una nueva tarea
  const addTask = () => {
    if (newTask.trim() === '') return;
    
    const newTaskObj = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false
    };
    
    setTasks(prevTasks => [...prevTasks, newTaskObj]);
    setNewTask('');
  };

  // Función para eliminar una tarea
  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  // Función para marcar tarea como completada/no completada
  const toggleComplete = (id) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Función para iniciar la edición de una tarea
  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  // Función para guardar la edición
  const saveEdit = () => {
    if (editingText.trim() === '') return;
    
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === editingId ? { ...task, text: editingText.trim() } : task
    ));
    
    setEditingId(null);
    setEditingText('');
  };

  // Función para cancelar la edición
  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  // Manejar el evento Enter en los inputs
  const handleKeyPress = (e, action) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '40px' }}>
        
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '30px', color: 'white' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            marginBottom: '10px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            📝 Lista de Tareas
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: '0.9' }}>
            Organiza tus actividades diarias de forma eficiente
          </p>
        </header>

        {/* Formulario para agregar nueva tarea */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          padding: '25px',
          marginBottom: '25px'
        }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'stretch' }}>
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => handleKeyPress(e, addTask)}
              placeholder="Escribe una nueva tarea..."
              style={{
                flex: 1,
                padding: '15px',
                border: '2px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <button
              onClick={addTask}
              style={{
                padding: '15px 30px',
                background: '#4f46e5',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Agregar
            </button>
          </div>
        </div>

        {/* Lista de tareas */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          overflow: 'hidden',
          marginBottom: '25px'
        }}>
          {totalTasks === 0 ? (
            <div style={{ 
              padding: '60px 20px', 
              textAlign: 'center', 
              color: '#6b7280' 
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📋</div>
              <p style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '8px' }}>
                No hay tareas pendientes
              </p>
              <p style={{ fontSize: '0.95rem' }}>¡Agrega tu primera tarea arriba!</p>
            </div>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {tasks.map((task) => (
                <li key={task.id} style={{
                  borderBottom: '1px solid #f1f5f9',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px'
                }}>
                  {/* Checkbox */}
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                  />
                  
                  {/* Contenido de la tarea */}
                  <div style={{ flex: 1 }}>
                    {editingId === task.id ? (
                      // Modo edición
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <input
                          type="text"
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onKeyPress={(e) => handleKeyPress(e, saveEdit)}
                          style={{
                            flex: 1,
                            padding: '8px 12px',
                            border: '2px solid #4f46e5',
                            borderRadius: '6px',
                            fontSize: '16px',
                            outline: 'none'
                          }}
                          autoFocus
                        />
                        <button
                          onClick={saveEdit}
                          style={{
                            padding: '8px 12px',
                            background: '#10b981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer'
                          }}
                        >
                          ✓
                        </button>
                        <button
                          onClick={cancelEdit}
                          style={{
                            padding: '8px 12px',
                            background: '#6b7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer'
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      // Modo vista
                      <span 
                        style={{
                          fontSize: '16px',
                          color: task.completed ? '#9ca3af' : '#374151',
                          textDecoration: task.completed ? 'line-through' : 'none',
                          cursor: 'pointer'
                        }}
                        onDoubleClick={() => startEditing(task.id, task.text)}
                      >
                        {task.text}
                      </span>
                    )}
                  </div>
                  
                  {/* Botones de acción */}
                  {editingId !== task.id && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => startEditing(task.id, task.text)}
                        style={{
                          padding: '8px 12px',
                          background: '#f59e0b',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        style={{
                          padding: '8px 12px',
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Estadísticas */}
        {totalTasks > 0 && (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            padding: '20px',
            marginBottom: '25px'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '14px',
              color: '#6b7280',
              marginBottom: '15px',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <span>Total: {totalTasks} {totalTasks === 1 ? 'tarea' : 'tareas'}</span>
              <span>Completadas: {completedTasks}</span>
              <span>Pendientes: {pendingTasks}</span>
            </div>
            <div style={{
              height: '8px',
              background: '#e5e7eb',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div 
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
                  borderRadius: '4px',
                  transition: 'width 0.3s ease',
                  width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%`
                }}
              />
            </div>
          </div>
        )}

        {/* Instrucciones */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '14px', color: '#4f46e5', lineHeight: '1.6' }}>
            💡 <strong>Consejos:</strong> Haz clic en el checkbox para marcar completada • 
            Haz doble clic en el texto para editar • 
            Usa Enter para guardar cambios
          </p>
        </div>
      </div>
    </div>
  );
}