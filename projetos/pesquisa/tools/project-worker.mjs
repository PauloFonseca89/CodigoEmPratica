import {parentPort,workerData} from 'node:worker_threads';
import {executeCase} from './evaluator.js';
parentPort.postMessage(await executeCase(workerData.code,workerData.entry,workerData.test));
