import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import TaskCard from './TaskCard'

function Column({ id, title, tasks, onEdit, onDelete }) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl p-4 flex-1 min-h-[400px] transition ${
        isOver ? 'bg-blue-50' : 'bg-gray-100'
      }`}
    >
      <h3 className="font-semibold text-gray-700 mb-4 flex items-center justify-between">
        {title}
        <span className="text-xs bg-white text-gray-500 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </h3>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
          ))}
          {tasks.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-6">No tasks</p>
          )}
        </div>
      </SortableContext>
    </div>
  )
}

export default Column