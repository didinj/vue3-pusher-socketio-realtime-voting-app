<template>
    <form @submit.prevent="submitPoll" class="new-poll-form">
        <input v-model="question" placeholder="Poll question" required />
        <div v-for="(option, index) in options" :key="index">
            <input v-model="options[index]" placeholder="Option" required />
        </div>
        <button type="button" @click="addOption">Add Option</button>
        <button type="submit">Create Poll</button>
    </form>
</template>

<script setup>
import { ref } from 'vue';
import { socket } from '../realtime/socket';

const question = ref('');
const options = ref(['', '']);

function addOption() {
    options.value.push('');
}

function submitPoll() {
    if (question.value.trim() && options.value.every(o => o.trim())) {
        socket.emit('createPoll', { question: question.value, options: options.value });
        question.value = '';
        options.value = ['', ''];
    } else {
        alert('Please fill in all fields');
    }
}
</script>


<style scoped>
.new-poll-form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 2rem;
}
input {
    padding: 0.25rem;
    border-radius: 4px;
    border: 1px solid #ccc;
}
button {
    padding: 0.25rem 0.5rem;
    cursor: pointer;
}
</style>