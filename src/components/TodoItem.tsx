import type { Todo } from "../types/todos"

interface TodoItemProps{
    todo: Todo;
    onCompletedChange : (id:number, completed: boolean) => void;
    onDelete: (id:number) => void;
}

export default function TodoItem({todo, onCompletedChange, onDelete} : TodoItemProps){
    return(
        <div className="flex items-center gap-1">
            <label className="flex items-center gap-2 border-gray-400 border rounded-m p-2 bg-white hover:bg-slate-500 grow">
                <input 
                type="checkbox" 
                className="scale-125"
                checked={todo.completed}
                onChange={(e) => onCompletedChange(todo.id,e.target.checked)}
                />
                <span className={todo.completed ? "line-through text-gray-400" : ""}>{todo.title}

                </span>
            </label>
            <button onClick={() => onDelete(todo.id)} className="text-gray-500 p-2">
                삭제
            </button>
        </div>
    )
}
