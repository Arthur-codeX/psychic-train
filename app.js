require("dotenv").config();
//import we use require
//import express from ""
//const express=require("")
const express = require("express");
const cluster = require("node:cluster");
const os = require("node:os");
const process = require("node:process");

//Utilz
process.env.TZ = "Africa/Nairobi";

/*
js language: type safety
Owners->Angular  web frame work.
->typescript as superset for js
-> write code -> convert to plain js -> runs
android:python ,google ->java -> kotlin
*/

const PORT = process.env.PORT || 5050;
const LESS_CPU = process.env.LESS_CPU || 0;
const numCPUs = os.cpus().length;

//send sms ->
//send

//8 cpu
//less -2
//8-2=6 >

//flask app-> run only one 4-> utilizes only one.
//nodejs 4 cpu -> 8 node process ->

// Fix BigInt JSON issue
BigInt.prototype.toJSON = function () {
  return this.toString();
};

//create an express app
const app = express();

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);
  console.log(`Available CPUs: ${numCPUs}`);

  //get workers
  //Math.max(4,30)->30
  const forkCount = Math.max(1, numCPUs - LESS_CPU);

  console.log("Number of workers -> ", forkCount);

  for (let i = 0; i < forkCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.error(
      `Worker ${worker.process.pid} died (code:${code}, signal:${signal})`,
    );
    console.log("Restarting a  new worker ...");
    cluster.fork();
  });
} else {
  app.listen(PORT, () => {
    console.log(
      `Worker ${process.pid} started,server running on port ${PORT} `,
    );
  });
}
