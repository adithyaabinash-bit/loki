/**
 * Deterministic Built-in AI strategist used as default and as automatic fallback
 * when Local LLM mode is disabled, fails validation, or is unreachable.
 */
export function decideBuiltinIntent(snapshot, goalState) {
  const invCount = snapshot?.inventory?.length || 0;

  if (invCount >= 32) {
    return {
      thought: 'Inventory nearly full — returning to deposit surplus items.',
      intent: 'deposit_to_chests',
      args: {}
    };
  }

  if (snapshot?.food <= 14 && (snapshot?.inventory || []).some((i) => i.name.includes('bread') || i.name.includes('cooked'))) {
    return {
      thought: 'Hunger is getting low — eating food.',
      intent: 'eat',
      args: {}
    };
  }

  if (snapshot?.isNight && !goalState?.activeTask) {
    return {
      thought: 'Nighttime and idle — returning home.',
      intent: 'go_home',
      args: {}
    };
  }

  return {
    thought: 'No urgent chores — staying idle and alert.',
    intent: 'idle',
    args: {}
  };
}
