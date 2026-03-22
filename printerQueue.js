
//Step 1: Queue class in JavaScript
class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(item) {
        // Add item to the end
        this.items.push(item);
    }

    dequeue() {
        // Remove item from the front
        return this.items.shift();
    }

    peek() {
        // See the front item
        return this.isEmpty() ? null : this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    print() {
        return this.items.map(item => item.toString());
    }
}


//Step 2: PrintJob and PrinterQueue classes

class PrintJob {
    constructor(name, pages) {
        this.name = name;
        this.pages = pages;
    }

    toString() {
        return `${this.name} (${this.pages} pages)`;
    }
}

class PrinterQueue {
    constructor() {
        this.queue = new Queue();
    }

    addJob(name, pages) {
        const job = new PrintJob(name, pages);
        this.queue.enqueue(job);
        console.log(`Added job: ${job}`);
    }

    processJob() {
        if (!this.queue.isEmpty()) {
            const job = this.queue.dequeue();
            console.log(`Processing job: ${job}`);
        } else {
            console.log("No jobs to process.");
        }
    }

    printQueue() {
        if (this.queue.isEmpty()) {
            console.log("Printer queue is empty.");
        } else {
            console.log("Current Printer Queue:");
            this.queue.items.forEach(job => console.log(`- ${job}`));
        }
    }
}


//Step 3: Test the PrinterQueue
const printer = new PrinterQueue();

// Add jobs
printer.addJob("ali", 5);
printer.addJob("salim", 10);
printer.addJob("abood", 2);

// Print current queue
printer.printQueue();

// Process jobs
printer.processJob();
printer.processJob();

// Print queue after processing
printer.printQueue();

// Add another job
printer.addJob("David", 7);

// Process remaining jobs
while (!printer.queue.isEmpty()) {
    printer.processJob();
}