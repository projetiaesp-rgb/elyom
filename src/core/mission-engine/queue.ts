import { Mission } from "./types";

const missionQueue: Mission[] = [];

export function addMission(mission: Mission) {
  missionQueue.push(mission);
}

export function getNextMission() {
  return missionQueue.shift();
}

export function getQueue() {
  return missionQueue;
}

export function getQueueLength() {
  return missionQueue.length;
}

export function clearQueue() {
  missionQueue.length = 0;
}