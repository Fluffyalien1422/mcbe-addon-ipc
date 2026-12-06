/**
 * @internal
 */
export enum IpcTypeFlag {
  Send = "0",
  // "1" and "3" were streamed sends and invokes, which are no longer
  // supported. Don't reuse them: older routers still send them.
  Invoke = "2",
}

export interface SendOptions {
  /**
   * The event ID.
   */
  event: string;
  /**
   * The payload. Ensure this can be serialized to JSON, otherwise some data may be lost.
   */
  payload: SerializableValue;
}

export interface InvokeOptions extends SendOptions {
  /**
   * If `true`, {@link Failure}s will be thrown rather than returned.
   */
  throwFailures?: boolean;
}

/**
 * @internal
 */
export interface InternalInvokeOptions extends InvokeOptions {
  payload: string;
}

/**
 * Values that can be serialized and sent using IPC.
 * Note that this is not completely typesafe.
 */
export type SerializableValue = string | number | boolean | null | object;

export type ScriptEventListener = (
  payload: SerializableValue
  // technically SerializableValue can already be Promise
  // but we need to explicitly allow promise here to make eslint happy
) => SerializableValue | Promise<SerializableValue>;
