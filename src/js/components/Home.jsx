import React from "react";
import { useState } from "react";




//create your first component
const Home = () => {
	const [inputValue, setInputValue] = useState("")
	const [tasks, setTasks] = useState([])



	return (
		<div className="todo-page">
			<h1>ToDo's</h1>
			<div className="todo-card">
				<input className="todo-input"
					placeholder={tasks.length === 0 ? "No hay tareas, añadir tareas" : "Añadir tarea"}
					value={inputValue}
					onChange={(event) => setInputValue(event.target.value)}
					onKeyDown={(event) => {
						if (event.key === "Enter") {
							if (inputValue.trim() !== "") {
								setTasks([...tasks, inputValue.trim()])
								setInputValue("")
							}
						}
					}}
				/>

				<ul className="todo-list">
					{tasks.map((task, index) => (
							<li className="task-item" key={index}>
								{task}
								<button className="delete-button" onClick={() => {
									setTasks(tasks.filter((_, i) => i !== index))
								}}>
									×
								</button>
							</li>
						))
					}
				</ul>

				<div className="todo-footer">
					{tasks.length} item left
				</div>
			</div>
		</div>
	);
};

export default Home;