import {parentPort,workerData} from 'node:worker_threads';
import {executeCase} from '../public/evaluator.js';
parentPort.postMessage(await executeCase(workerData.code,workerData.entry,workerData.test));
