<template>
  <div style="padding:16px">
    <h3>Stats 📊</h3>
    <p>Pending: {{ pendingTodos.length }}</p>
    <p>Completed: {{ completedTodos.length }}</p>
    <p>Total: {{ total }}</p>
  </div>
</template>

<script>
import { mapState } from 'pinia';
import { useTodos } from '@/stores/todos';

export default {
  name: 'StatsView',
  computed: {
    ...mapState(useTodos, [
      'pendingTodos',
      'completedTodos'
    ]),
    total() {
      return this.pendingTodos.length + this.completedTodos.length;
    }
  }
}
</script>