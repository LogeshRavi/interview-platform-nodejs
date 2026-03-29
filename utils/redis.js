import { Redis } from "@upstash/redis";
import dotenv from "dotenv";

dotenv.config();

console.log("Connecting to Redis...", process.env.UPSTASH_REDIS_REST_URL);
console.log("Connecting to Redis...", process.env.UPSTASH_REDIS_REST_TOKEN);

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

export default redis;