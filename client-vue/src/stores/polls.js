import { defineStore } from "pinia";
import { ref } from "vue";

export const usePollStore = defineStore("polls", () => {
  const polls = ref([]);

  function setPolls(list) {
    polls.value = list;
  }
  function addOrReplacePoll(poll) {
    const idx = polls.value.findIndex(x => x.id === poll.id);
    if (idx === -1) polls.value.push(poll);
    else polls.value[idx] = poll;
  }

  return { polls, setPolls, addOrReplacePoll };
});
