import AddTodoForm from "./components/AddTodoForm";
import useTodos from "./components/hooks/useTodos";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";


function App(){

    const {
        todos,
        setTodoCompleted,
        addTodo,
        deletedTodo,
        deleteAllCompletedTodos

    } = useTodos();

    return(
        <main className="py-8 h-screen space-y-5 overflow-y-auto">
            <h1 className="font-bold text-3xl text-center">나의 일정</h1>
            <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5 space-y-6">
                <AddTodoForm onSubmit={addTodo} />
                <TodoList
                    todos={todos}
                    onCompletedChange={setTodoCompleted}
                    onDelete={deletedTodo} 
                />
                <TodoSummary todos={todos} deleteAllCompleted={deleteAllCompletedTodos}/>
            </div>
        </main>
    )

}

export default App;