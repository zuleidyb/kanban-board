import { useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import initialTasks from './data/initialTasks'
import Board from './components/Board'
import TaskModal from './components/TaskModal'

function App() {
  const [tasks, setTasks] = useLocalStorage('kanban-tasks', initialTasks)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  function handleAddClick() {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  function handleEditClick(task) {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  function handleDelete(taskId) {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  function handleSave(taskData) {
    setTasks((prev) => {
      const exists = prev.some((task) => task.id === taskData.id)
      if (exists) {
        return prev.map((task) => (task.id === taskData.id ? taskData : task))
      }
      return [...prev, taskData]
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Kanban Board</h1>
          <button
            onClick={handleAddClick}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            + New Task
          </button>
        </div>

        <Board
          tasks={tasks}
          setTasks={setTasks}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialTask={editingTask}
      />
    </div>
  )
}

export default App