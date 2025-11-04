<template>
  <div>
    <h1>Polls</h1>
    <PollItem v-for="poll in polls" :key="poll.id" :poll="poll" />
  </div>
</template>


<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import { usePollStore } from '../stores/polls';
import { socket } from '../realtime/socket';

const store = usePollStore();

onMounted(() => {
  socket.on('polls', (list) => store.setPolls(list));
});

onBeforeUnmount(() => {
  socket.off('polls');
});
// import { createPusher } from '../realtime/pusher';

// const store = usePollStore();
// const pusher = createPusher();
// const channel = pusher.subscribe('polls');

// channel.bind('poll-created', (poll) => store.addOrReplacePoll(poll));
// channel.bind('poll-voted', ({ poll }) => store.addOrReplacePoll(poll));

async function vote(pollId, optionIndex) {
  const poll = store.polls.find(p => p.id === pollId);
  const choice = poll.options[optionIndex];
  choice.votes += 1; // optimistic

  try {
    // Socket.IO
    socket.emit('vote', { pollId, optionIndex });
    // Or Pusher via HTTP POST
    // await axios.post(`${API}/polls/${pollId}/vote`, { optionIndex });
  } catch (err) {
    choice.votes -= 1; // rollback
    alert('Vote failed: ' + (err?.message || 'unknown')); 
  }
}
</script>

<style scoped>
.poll-list {
  max-width: 600px;
  margin: 0 auto;
  padding: 1rem;
}
</style>