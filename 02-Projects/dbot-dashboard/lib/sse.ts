// SSE client management for real-time updates
type SSEClient = {
  id: string;
  controller: ReadableStreamDefaultController;
};

const clients: Map<string, SSEClient> = new Map();

export function addClient(id: string, controller: ReadableStreamDefaultController) {
  clients.set(id, { id, controller });
}

export function removeClient(id: string) {
  clients.delete(id);
}

export function broadcast(data: object) {
  const message = `data: ${JSON.stringify(data)}\n\n`;
  clients.forEach(client => {
    try {
      client.controller.enqueue(new TextEncoder().encode(message));
    } catch {
      clients.delete(client.id);
    }
  });
}

export function getClientCount(): number {
  return clients.size;
}
