import { useState } from "react";
import { Check, Clipboard, List, Plus, Pencil, Trash2 } from "lucide-react";
import {
  completeTodo,
  createTodo,
  deleteTodo,
  updateTodo,
} from "@/store/todosSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";

const TodoApp = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.todos
  );

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(createTodo(trimmed));
    setText("");
  };

  const startEditing = (id: number, currentText: string) => {
    setEditingId(id);
    setEditingText(currentText);
  };

  const saveEdit = () => {
    if (editingId === null) return;
    const trimmed = editingText.trim();
    if (!trimmed) return;
    dispatch(updateTodo({ id: editingId, text: trimmed }));
    setEditingId(null);
    setEditingText("");
  };

  const activeTodos = items.filter((todo) => todo.completed === false);
  const completedTodos = items.filter((todo) => todo.completed === true);
  const handleClearCompleted = () => {
    completedTodos.forEach((todo) => {
      dispatch(deleteTodo(todo.id));
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-400 text-white py-5 text-center">
        <h1>To-Do App</h1>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Add Item */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-blue-400 rounded-lg p-4 shadow-md">
              <Clipboard className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-gray-400 mt-5">ADD ITEM</h2>
          </div>

          <div className="flex items-end gap-4">
            <div className="flex-1">
              <label className="text-blue-400 text-sm mb-2 block">
                What do you want to do?
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTodo()}
                className="w-full border-b-2 border-blue-400 pb-2 text-gray-700 outline-none placeholder-gray-400"
                placeholder="I want to do something good"
              />
            </div>
            <button
              onClick={addTodo}
              className="bg-blue-400 hover:bg-blue-500 text-white rounded-full p-4 shadow-lg transition-colors"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </div>

        {loading && (
          <p className="text-xs text-gray-500 text-center">loading ...</p>
        )}
        {error && <p className="text-xs text-red-500 text-center">{error}</p>}

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-yellow-500 rounded-lg p-4 shadow-md">
              <List className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-gray-400 mt-5 whitespace-nowrap">
              {activeTodos.length > 0
                ? `TO-DO LIST (${activeTodos.length})`
                : "TO-DO LIST"}
            </h2>
          </div>

          <div className="space-y-4">
            {activeTodos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-4 py-3 border-b border-gray-200 last:border-b-0"
              >
                <button
                  onClick={() => dispatch(completeTodo(todo.id))}
                  className="bg-blue-400 hover:bg-blue-500 rounded-full p-2 transition-colors shrink-0"
                >
                  <Check className="w-5 h-5 text-white" />
                </button>

                {editingId === todo.id ? (
                  <>
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && saveEdit()}
                      onBlur={saveEdit}
                      className="flex-1 text-gray-600 outline-none border-b border-gray-300 pb-1"
                      autoFocus
                    />
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-gray-600">{todo.todo}</span>
                    <button
                      onClick={() => startEditing(todo.id, todo.todo)}
                      className="text-green-500 hover:text-green-600 transition-colors"
                    >
                      <Pencil className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => dispatch(deleteTodo(todo.id))}
                      className="text-red-500 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            ))}
            {activeTodos.length === 0 && (
              <p className="text-gray-400 text-center py-4">No active tasks</p>
            )}
          </div>
        </div>

        {/* Completed Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-green-500 rounded-lg p-4 shadow-md">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-gray-400 mt-5 whitespace-nowrap">
              {completedTodos.length > 0
                ? `COMPLETED (${completedTodos.length})`
                : "COMPLETED"}
            </h2>
          </div>

          <div className="space-y-4">
            {completedTodos.map((todo) => (
              <div key={todo.id} className="flex items-center gap-4 py-3">
                <span className="flex-1 text-gray-400 line">{todo.todo}</span>
                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="text-red-500 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
            {completedTodos.length === 0 && (
              <p className="text-gray-400 text-center py-4">
                No completed tasks
              </p>
            )}
          </div>
          {completedTodos.length > 0 && (
            <div className="flex justify-end mt-4">
              <button
                onClick={handleClearCompleted}
                className="text-sm text-red-500 hover:text-red-600 flex items-center gap-2 border p-[5px] rounded-[5px]"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
