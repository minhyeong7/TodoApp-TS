// 커스텀 훅

import { useEffect, useState } from "react";
import type { Todo } from "../../types/todos";
import { dummyData } from "../../data/todos";

export default function useTodos(){
        const [todos,setTodos] = useState(() => {
            const savedTodos: Todo[] =JSON.parse(localStorage.getItem('todos') || '[]')
    
            return savedTodos.length >0 ? savedTodos : dummyData;
        });
    
        useEffect(() =>{
         localStorage.setItem('todos',JSON.stringify(todos));
    
        },[todos])
    
        // 할일 체크
        function setTodoCompleted(id: number, completed: boolean){
            setTodos((prevTodos) => prevTodos.map(todo => (
                todo.id == id ? {...todo, completed} : todo
            )))
        }
    
        // 추가 기능
        function addTodo(title : string){
            setTodos((prevTodos) => [
                {
                    id: Date.now(),
                    title,
                    completed:false
                },
                ...prevTodos,
            ])
        }
    
        // 삭제 기능
        function deletedTodo(id:number){
            setTodos((prevTodos) => prevTodos.filter(todo => todo.id !==id));
        }
    
        // 한 일들 전체 삭제
        function deleteAllCompletedTodos(){
            setTodos(
                (prevTodos) => prevTodos.filter( todo => !todo.completed)
            )
        }

        return {
            todos,
            setTodoCompleted,
            addTodo,
            deletedTodo,
            deleteAllCompletedTodos
        }
}