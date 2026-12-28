/**
 * Returns the only event details that are safe to log: the event type and the entity ID.
 * Do not log the event itself, it contains the access token and may contain patient data.
 */
export const getEventLogInfo = (event, hookType) => {
  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { hookType };
  }

  const { metadata, data, apiId, request, response } = body ?? {};

  return {
    hookType,
    // Notifications
    entityTypeName: metadata?.entityTypeName,
    actionName: metadata?.actionName,
    // Interceptors
    apiId,
    entityId:
      data?.entity?._id ??
      response?.entities?.map((entity) => entity?._id) ??
      response?.body?._id ??
      request?.pathVariables?.find(({ name }) => name === "id")?.value,
  };
};
