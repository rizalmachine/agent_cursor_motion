export const actors = {
  Shell: '#d6ee86',
  Type: '#ffc98e',
  Charts: '#a8e6cb'
};

export const cues = [
  { id: 'shell', actor: 'Shell', start: 0, drop: 720, after: [], action: 'Place workspace' },
  { id: 'status', actor: 'Shell', start: 840, drop: 1260, after: ['shell'], action: 'Add status' },
  { id: 'dock', actor: 'Shell', start: 1630, drop: 2230, after: ['shell'], action: 'Mount completion dock' },
  { id: 'title', actor: 'Type', start: 760, drop: 1260, after: ['shell'], action: 'Set heading' },
  { id: 'chart-label', actor: 'Type', start: 1320, drop: 1750, after: ['title'], action: 'Label chart' },
  { id: 'insight', actor: 'Type', start: 2400, drop: 3070, after: ['series'], action: 'Write takeaway' },
  { id: 'grid', actor: 'Charts', start: 820, drop: 1460, after: ['shell'], action: 'Draw grid' },
  { id: 'series', actor: 'Charts', start: 1540, drop: 2300, after: ['grid'], action: 'Draw delivery trend' }
];

export function validatePlan(plan, roster) {
  const byId = new Map(plan.map(cue => [cue.id, cue]));
  if (byId.size !== plan.length) throw new Error('Duplicate cue ID');
  for (const cue of plan) {
    if (!Object.hasOwn(roster, cue.actor) || !Number.isFinite(cue.start) ||
        !Number.isFinite(cue.drop) || cue.start < 0 || cue.drop <= cue.start) {
      throw new Error('Invalid owner or timing for ' + cue.id);
    }
    for (const predecessor of cue.after) {
      const parent = byId.get(predecessor);
      if (!parent || parent.drop > cue.start) throw new Error('Invalid dependency for ' + cue.id);
    }
  }
  for (const owner of Object.keys(roster)) {
    const lane = plan.filter(cue => cue.actor === owner).sort((a, b) => a.start - b.start);
    if (lane.some((cue, index) => index && lane[index - 1].drop > cue.start)) {
      throw new Error('Overlapping cues for ' + owner);
    }
  }
}
