package vip.mate.memory.lifecycle;

/**
 * Published after prefetchAll completes, before the LLM call.
 *
 * @param context the turn context
 * @author sie-master Team
 */
public record TurnStartedEvent(TurnContext context) {}
