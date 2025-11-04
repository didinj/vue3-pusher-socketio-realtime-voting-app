import Pusher from 'pusher-js';

const KEY = import.meta.env.VITE_PUSHER_KEY;
const CLUSTER = import.meta.env.VITE_PUSHER_CLUSTER;

export function createPusher() {
  return new Pusher(KEY, { cluster: CLUSTER });
}