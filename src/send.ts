import { system } from "@minecraft/server";
import { IpcTypeFlag, SendOptions } from "./common.js";

/**
 * Sends an already serialized message. Messages of any length are sent whole:
 * Minecraft no longer limits a script event message to 2048 characters.
 * @internal
 */
export function sendInternal(
  flag: IpcTypeFlag,
  event: string,
  payload: string
): void {
  system.sendScriptEvent(event, flag + payload);
}

/**
 * @internal
 */
export function send(options: SendOptions): void {
  sendInternal(
    IpcTypeFlag.Send,
    options.event,
    JSON.stringify(options.payload)
  );
}
