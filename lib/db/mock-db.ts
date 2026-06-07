/**
 * Mock database service with ACID-compliant transaction behavior.
 *
 * This is an in-memory store designed for the Vercel free-tier trial. It is
 * intentionally framework-agnostic and has no UI concerns (SRP). Each write
 * goes through `runTransaction`, which simulates:
 *
 *  - Atomicity:   a unit of work either fully commits or fully rolls back.
 *  - Consistency: validated records only; a failed invariant aborts the txn.
 *  - Isolation:   a process-wide async mutex serializes commits so concurrent
 *                 requests never interleave partial writes.
 *  - Durability:  committed records are snapshotted; an in-flight commit that
 *                 throws restores the previous snapshot.
 *
 * NOTE: state resets on cold start — appropriate for a demo, not production.
 */

export type Collection = "contacts" | "talentRequests" | "candidates";

export interface StoredRecord {
  readonly id: string;
  readonly createdAt: string;
  readonly [key: string]: unknown;
}

interface Store {
  contacts: StoredRecord[];
  talentRequests: StoredRecord[];
  candidates: StoredRecord[];
}

export class TransactionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TransactionError";
  }
}

/** A simple promise-chain mutex providing isolation between transactions. */
class Mutex {
  private chain: Promise<void> = Promise.resolve();

  run<T>(task: () => Promise<T>): Promise<T> {
    const result = this.chain.then(task, task);
    // Keep the chain alive regardless of task outcome.
    this.chain = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }
}

class MockDatabase {
  private store: Store = {
    contacts: [],
    talentRequests: [],
    candidates: [],
  };

  private readonly mutex = new Mutex();

  /** Deterministic-enough unique id for a demo environment. */
  private newId(prefix: string): string {
    const rand = Math.random().toString(36).slice(2, 10);
    return `${prefix}_${Date.now().toString(36)}${rand}`;
  }

  private snapshot(): Store {
    return {
      contacts: [...this.store.contacts],
      talentRequests: [...this.store.talentRequests],
      candidates: [...this.store.candidates],
    };
  }

  /**
   * Run a unit of work atomically and in isolation.
   *
   * The `work` callback receives a transaction handle that stages an insert.
   * If `work` throws (a consistency/invariant failure), the whole store is
   * rolled back to the pre-transaction snapshot.
   */
  async runTransaction<T>(
    work: (tx: TransactionContext) => Promise<T> | T,
  ): Promise<T> {
    return this.mutex.run(async () => {
      const backup = this.snapshot();
      const tx = new TransactionContext(this.store, (prefix) =>
        this.newId(prefix),
      );
      try {
        const result = await work(tx);
        tx.commit();
        return result;
      } catch (error) {
        // Rollback: restore the previous snapshot wholesale.
        this.store.contacts = backup.contacts;
        this.store.talentRequests = backup.talentRequests;
        this.store.candidates = backup.candidates;
        if (error instanceof TransactionError) throw error;
        throw new TransactionError(
          error instanceof Error ? error.message : "Transaction failed",
        );
      }
    });
  }

  count(collection: Collection): number {
    return this.store[collection].length;
  }
}

/**
 * The handle passed into a transaction. Staged inserts are applied to the live
 * store only when `commit()` is called by the runner — keeping partial writes
 * out of the store until the unit of work succeeds.
 */
export class TransactionContext {
  private staged: Array<() => void> = [];
  private lastId = "";

  constructor(
    private readonly store: Store,
    private readonly idFactory: (prefix: string) => string,
  ) {}

  /**
   * Stage an insert. Throws a TransactionError (triggering rollback) when the
   * record fails a basic consistency invariant.
   */
  insert(collection: Collection, record: Record<string, unknown>): string {
    if (!record || typeof record !== "object") {
      throw new TransactionError("Cannot persist an empty record");
    }
    const prefix = COLLECTION_PREFIX[collection];
    const id = this.idFactory(prefix);
    const row: StoredRecord = {
      ...record,
      id,
      createdAt: new Date().toISOString(),
    };
    this.lastId = id;
    this.staged.push(() => {
      this.store[collection].push(row);
    });
    return id;
  }

  /** Apply all staged operations. Called by the transaction runner. */
  commit(): void {
    for (const apply of this.staged) apply();
    this.staged = [];
  }

  get transactionId(): string {
    return this.lastId;
  }
}

const COLLECTION_PREFIX: Record<Collection, string> = {
  contacts: "ctc",
  talentRequests: "req",
  candidates: "cnd",
};

/**
 * Singleton instance. Persisted on `globalThis` so it survives Next.js dev
 * hot-reloads (module re-evaluation) within a single server process.
 */
const globalForDb = globalThis as unknown as { __ttgDb?: MockDatabase };

export const db: MockDatabase =
  globalForDb.__ttgDb ?? (globalForDb.__ttgDb = new MockDatabase());
