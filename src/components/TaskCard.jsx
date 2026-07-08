import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const priorityColors = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
}

function TaskCard({ task, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing"
      >
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-medium text-gray-800">{task.title}</h4>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${priorityColors[task.priority]}`}
          >
            {task.priority}
          </span>
        </div>
        <p className="text-sm text-gray-500">{task.description}</p>
      </div>

      <div className="flex gap-3 mt-3 text-xs">
        <button
          onClick={() => onEdit(task)}
          className="text-blue-500 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskCard