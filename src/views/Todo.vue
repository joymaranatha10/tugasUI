<template>
  <h3>To-Do ⏳</h3>

  <!-- SEARCH BAR -->
  <div style="margin: 16px 0;">
    <input 
      v-model="searchQuery" 
      type="text" 
      placeholder="Search todo..." 
      style="padding: 6px 8px; width: 250px;"
    />
    <button 
      v-if="searchQuery" 
      @click="searchQuery = ''" 
      style="margin-left: 8px;"
    >
      Clear
    </button>
  </div>

  <!-- FORM INPUT -->
  <form @submit.prevent="onAddTodo">
    <input v-model="todo.text" type="text" name="text" />
    <button :disabled="!todo.text" type="submit" style="margin: 0 8px;">Add</button>
  </form>

  <!-- LIST -->
  <div style="margin-top: 16px;">
    <ul>
      <li 
        v-for="pendingTodo in filteredPendingTodos" 
        :key="pendingTodo.id" 
        style="margin: 8px 0"
      >
        <span style="margin: 0 8px;">{{ pendingTodo.text }}</span>
        <button @click="updateTodo({ ...pendingTodo, isCompleted: true})" style="margin: 0 4px;">✅</button>
        <button @click="destroyTodo(pendingTodo.id)">❌</button>
      </li>

      <!-- Jika hasil pencarian kosong -->
      <li v-if="filteredPendingTodos.length === 0" style="color: gray; margin-top: 8px;">
        Tidak ada todo yang cocok.
      </li>
    </ul>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  data: () => ({
    searchQuery: "",   // <-- tambahkan
    todo: {
      id: null,
      text: null,
      isCompleted: false
    }
  }),

  computed: {
    ...mapState(useTodos, ['pendingTodos', 'completedTodos']),

    // filteredPendingTodos: hasil filter berdasarkan searchQuery (case-insensitive)
    filteredPendingTodos() {
      const q = (this.searchQuery || '').trim().toLowerCase();
      if (!q) return this.pendingTodos || [];
      return (this.pendingTodos || []).filter(item =>
        (item.text || '').toLowerCase().includes(q)
      );
    }
  },

  methods: {
    ...mapActions(useTodos, ['storeTodo', 'updateTodo', 'destroyTodo']),

    // wrapper supaya input form bersih setelah add
    onAddTodo() {
      if (!this.todo.text) return;
      // pastikan storeTodo menerima objek todo
      this.storeTodo({
        id: Date.now(),
        text: this.todo.text,
        isCompleted: false
      });
      this.todo.text = '';
    }
  }
}
</script>

<style scoped>

</style>
