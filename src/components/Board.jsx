import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import Column from './Column'

const columns = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

function Board({ tasks, setTasks, onEdit, onDelete }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  const getTasksByStatus = (status) => tasks.filter((task) => task.status === status)

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over) return

    const activeTask = tasks.find((t) => t.id === active.id)
    if (!activeTask) return

    // Figure out which column we're dropping into.
    // "over.id" is either another task's id, or a column id (if dropped on empty space).
    const overTask = tasks.find((t) => t.id === over.id)
    const overColumnId = overTask ? overTask.status : over.id

    if (activeTask.status !== overColumnId) {
      // Moving to a different column: just update its status.
      setTasks((prev) =>
        prev.map((task) =>
          task.id === activeTask.id ? { ...task, status: overColumnId } : task
        )
      )
    } else if (overTask && active.id !== over.id) {
      // Reordering within the same column.
      setTasks((prev) => {
        const columnTasks = prev.filter((t) => t.status === overColumnId)
        const otherTasks = prev.filter((t) => t.status !== overColumnId)

        const oldIndex = columnTasks.findIndex((t) => t.id === active.id)
        const newIndex = columnTasks.findIndex((t) => t.id === over.id)
        const reordered = arrayMove(columnTasks, oldIndex, newIndex)

        return [...otherTasks, ...reordered]
      })
    }
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="flex flex-col sm:flex-row gap-4">
        {columns.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={getTasksByStatus(col.id)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </DndContext>
  )
}

export default Board