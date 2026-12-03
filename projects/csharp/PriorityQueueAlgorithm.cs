using System;
using System.Collections.Generic;

namespace OrlandoVivas.CSharpLab
{
    /// <summary>
    /// Priority Queue Data Structure (BYU-Pathway CSE 212 Data Structures coursework).
    /// Always dequeues the highest-priority item; ties are resolved FIFO.
    /// </summary>
    public class PriorityQueueAlgorithm
    {
        private readonly List<(string Value, int Priority)> _queue = new();

        public int Count => _queue.Count;

        public void Enqueue(string value, int priority) => _queue.Add((value, priority));

        public string Dequeue()
        {
            if (_queue.Count == 0)
                throw new InvalidOperationException("The priority queue is empty.");

            int highIdx = 0;
            for (int i = 1; i < _queue.Count; i++)
            {
                if (_queue[i].Priority > _queue[highIdx].Priority)
                    highIdx = i;
            }
            string value = _queue[highIdx].Value;
            _queue.RemoveAt(highIdx);
            return value;
        }

        public static void RunDemo()
        {
            var pq = new PriorityQueueAlgorithm();
            pq.Enqueue("Routine Checkup", 1);
            pq.Enqueue("Emergency Triage", 5);
            pq.Enqueue("Urgent Lab Alert", 5);
            pq.Enqueue("Prescription Refill", 2);

            string first = pq.Dequeue();
            string second = pq.Dequeue();
            Console.WriteLine($"[CSE212 PriorityQueue] 1st: {first} | 2nd (FIFO tie): {second} | Remaining: {pq.Count}");
        }
    }
}
