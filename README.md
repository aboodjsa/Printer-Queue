# Printer Queue Simulation

## Summary
In this project, the simulation of **printer** is created using **queue** as the **data structure**. The print job is performed in the **First In First Out (FIFO)** sequence.

The project contains the following elements: 
- A **Queue** class including the `enqueue`, `dequeue`, `peek`, and `isEmpty` functions.  
- A **PrintJob** class containing each print job. 
- A **PrinterQueue** class used to control the queue of print jobs.
- A **test simulation** that illustrates adding, processing and viewing of print jobs. 

---

## Functionality
- Adding new print jobs to the queue.
- Processing of jobs according to their order of addition.
- Viewing the current printer queue.
- Support multiple print jobs.
---

## Classes

### `Queue`
- Handles **FIFO operations**.
- Methods:
  - `enqueue(item)` — Add item to the end of the queue.
  - `dequeue()` — Remove the first item from the queue.
  - `peek()` — View the first item without removing it.
  - `isEmpty()` — Check if the queue is empty.
  - `print()` — Get a readable array of queue items.

### `PrintJob`
- Represents a **print job**.
- Attributes:
  - `name` — Name of employee or job.
  - `pages` — Pages number.
- Function:
  - `toString()` — Returns string representation of the job.

### `PrinterQueue`
- Represents the **printer queue** of jobs.
- Functions:
  - `addJob(name, pages)` — Adds a new job.
  - `processJob()` — Processes the first job in the queue.
  - `printQueue()` — Prints all jobs in the current queue.

---

## How to Run
1. Clone or download the project repository.
2. Navigate to the project directory using your terminal.
3. Run the simulation with **Node.js**:

```bash
node printerQueue.js
