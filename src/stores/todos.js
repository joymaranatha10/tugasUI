import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: 0,
    todos: [],
  }),

  getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.isCompleted)
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted)
    }
  },

  actions: {

    // CREATE / ADD TODO
    storeTodo(payload) {
      if (!payload.text || payload.text.trim() === "") return

      this.todos.push({
        id: this.nextId++,
        text: payload.text.trim(),
        isCompleted: false
      })
    },

    // UPDATE TODO (text / completed)
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)

      if (index !== -1) {
        this.todos[index] = {
          ...this.todos[index],
          ...(payload.text !== undefined ? { text: payload.text } : {}),
          ...(payload.isCompleted !== undefined ? { isCompleted: payload.isCompleted } : {})
        }
      }
    },

    // DELETE TODO
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)

      if (index !== -1) {
        this.todos.splice(index, 1)
      }
    }
  },
})
