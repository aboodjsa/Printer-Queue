# Printer Queue Simulation

## Overview
This project simulates a **printer system** using a **queue data structure**. Print jobs are processed in the **First-In-First-Out (FIFO)** order, just like a real printer.  

The project includes:  
- A **Queue** class with `enqueue`, `dequeue`, `peek`, and `isEmpty` methods.  
- A **PrintJob** class representing each print job.  
- A **PrinterQueue** class to manage the queue of print jobs.  
- A **test simulation** showing adding, processing, and viewing print jobs.  

---

## Features
- Add new print jobs to the queue.  
- Process jobs in the order they were added.  
- View the current printer queue.  
- Works for multiple print jobs.  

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
- Properties:
  - `name` — Employee or job name.
  - `pages` — Number of pages.
- Method:
  - `toString()` — Return a string representation of the job.

### `PrinterQueue`
- Manages the **queue of print jobs**.
- Methods:
  - `addJob(name, pages)` — Add a new job.
  - `processJob()` — Process the first job in the queue.
  - `printQueue()` — Print all jobs currently in the queue.

---

## How to Run
1. Clone or download the repository.
2. Open the project folder in your terminal.
3. Run the simulation using **Node.js**:

```bash
node printerQueue.js
