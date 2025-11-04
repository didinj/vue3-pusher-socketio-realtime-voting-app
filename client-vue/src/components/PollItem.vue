<template>
    <div class="poll-item">
        <h3>{{ poll.question }}</h3>
        <ul>
            <li v-for="(option, index) in poll.options" :key="index">
                <button @click="vote(index)">{{ option.text }} ({{ option.votes }})</button>
            </li>
        </ul>
    </div>
</template>


<script setup>
import { usePollStore } from '../stores/polls';
import { socket } from '../realtime/socket';

const props = defineProps({ poll: Object });
const store = usePollStore();

function vote(optionIndex) {
    // Optimistic update
    props.poll.options[optionIndex].votes += 1;
    socket.emit('vote', { pollId: props.poll.id, optionIndex });
}
</script>


<style scoped>
.poll-item {
    border: 1px solid #ccc;
    padding: 0.5rem;
    margin-bottom: 1rem;
    border-radius: 8px;
}
button {
    margin: 0.25rem;
    padding: 0.25rem 0.5rem;
    cursor: pointer;
}
</style>