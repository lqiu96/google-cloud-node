/**
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// The following is a copy of the Status enum defined in @grpc/grpc-js,
// src/constants.ts. We need to use some of these statuses here and there,
// but we don't want to include the whole @grpc/grpc-js into the browser
// bundle just to have this small enum.

/**
 * Numeric gRPC status codes (copied from `@grpc/grpc-js` to avoid bundling it
 * in browser builds).
 *
 * REST fallback maps HTTP statuses to these codes (for example, `403` to `7`
 * `PERMISSION_DENIED`, `409` to `10` `ABORTED` unless the body specifies
 * `ALREADY_EXISTS`, `429` to `8` `RESOURCE_EXHAUSTED`, other `4xx` to
 * `FAILED_PRECONDITION`, and other `5xx` to `INTERNAL`).
 */
export enum Status {
  OK = 0,
  CANCELLED,
  UNKNOWN,
  INVALID_ARGUMENT,
  DEADLINE_EXCEEDED,
  NOT_FOUND,
  ALREADY_EXISTS,
  PERMISSION_DENIED,
  RESOURCE_EXHAUSTED,
  FAILED_PRECONDITION,
  ABORTED,
  OUT_OF_RANGE,
  UNIMPLEMENTED,
  INTERNAL,
  UNAVAILABLE,
  DATA_LOSS,
  UNAUTHENTICATED,
}

/**
 * Explicit HTTP-to-gRPC status code overrides used by
 * `rpcCodeFromHttpStatusCode`.
 *
 * Note that `409` maps to `Status.ABORTED` (`10`), not `ALREADY_EXISTS` (`6`),
 * unless the service returns an explicit RPC status in the response body.
 */
export const HttpCodeToRpcCodeMap = new Map([
  [400, Status.INVALID_ARGUMENT],
  [401, Status.UNAUTHENTICATED],
  [403, Status.PERMISSION_DENIED],
  [404, Status.NOT_FOUND],
  [409, Status.ABORTED],
  [416, Status.OUT_OF_RANGE],
  [429, Status.RESOURCE_EXHAUSTED],
  [499, Status.CANCELLED],
  [501, Status.UNIMPLEMENTED],
  [503, Status.UNAVAILABLE],
  [504, Status.DEADLINE_EXCEEDED],
]);

/**
 * Maps an HTTP status code to a numeric gRPC {@link Status} code.
 *
 * Explicit mappings come from `HttpCodeToRpcCodeMap` (for example, `403` to
 * `PERMISSION_DENIED`, `409` to `ABORTED`, `429` to `RESOURCE_EXHAUSTED`). All
 * `2xx` codes map to `OK`, all other `4xx` codes (such as `402`, `405`, `408`,
 * `412`, `422`) map to `FAILED_PRECONDITION`, all other `5xx` codes (such as
 * `502`) map to `INTERNAL`, and everything else maps to `UNKNOWN`.
 */
export function rpcCodeFromHttpStatusCode(httpStatusCode: number): number {
  if (HttpCodeToRpcCodeMap.has(httpStatusCode)) {
    return HttpCodeToRpcCodeMap.get(httpStatusCode)!;
  }
  // All 2xx
  if (httpStatusCode >= 200 && httpStatusCode < 300) {
    return Status.OK;
  }
  // All other 4xx
  if (httpStatusCode >= 400 && httpStatusCode < 500) {
    return Status.FAILED_PRECONDITION;
  }
  // All other 5xx
  if (httpStatusCode >= 500 && httpStatusCode < 600) {
    return Status.INTERNAL;
  }
  // Everything else
  return Status.UNKNOWN;
}
