import {Queue,Worker} from "bullmq";
import fs from 'fs';


const redisConfig = {
  connection: {
    host: 'redis-13326.c321.us-east-1-2.ec2.redns.redis-cloud.com',
    port: 13326,
    username: 'default',
    password: 'EpL57WpteTwMPIQ5EH1RuNzAO6rMOH3Z',
    socket: {
      tls: true,
      rejectUnauthorized: true,
      ca: [fs.readFileSync('./redis_ca.pem')], // Path to the CA certificate
    },
  },
};




export { redisConfig , Queue, Worker};
