// Local metadata fields that steer apply.mjs and must never reach Axiom.
const LOCAL_FIELDS = ['previousNames', 'enabled', 'disabledReason', 'notify'];

/**
 * Build the /v2/monitors request body for a committed monitor definition.
 *
 * With notifier IDs, a monitor marked `notify: true` receives them and every
 * other monitor receives an empty list, so it never notifies. Without notifier
 * IDs, `notifierIds` is omitted and the live notifiers stay as they are.
 *
 * @param {Record<string, unknown>} def
 * @param {string[]} notifierIds
 */
export function monitorRequestBody(def, notifierIds) {
  const body = { ...def };
  for (const field of LOCAL_FIELDS) delete body[field];

  if (notifierIds.length)
    body.notifierIds = def.notify === true ? notifierIds : [];
  else delete body.notifierIds;
  return body;
}
