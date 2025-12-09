// ...existing code...
<template>
  <h3>To-Do ⏳</h3>
  <!-- new: link ke halaman stats -->
  <router-link to="/stats" style="margin-bottom:8px;display:inline-block">View Stats</router-link>

  <form @submit.prevent="onSubmit">
    <input v-model="todo.text" type="text" name="text" />
    <button :disabled="!todo.text" type="submit" style="margin: 0 8px;">Add</button>
  </form>
  <!-- ...existing code... -->
</template>

<script>
import { mapActions, mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  name: 'TodoView',             // <-- tambahkan name multi-word untuk ESLint
  data: () => ({
    todo: {
      id: null,
      text: '',                // <-- ganti null -> '' supaya v-model aman
      isCompleted: false
    }
  }),
  computed: {
    ...mapState(useTodos, [
      'pendingTodos', 
      'completedTodos'
    ])
  },
  methods: {
    ...mapActions(useTodos, [
      'storeTodo', 
      'updateTodo',
      'destroyTodo'
    ]),
    onSubmit() {
      this.storeTodo(this.todo);
      this.todo = { id: null, text: '', isCompleted: false };
    }
  }
}
</script>