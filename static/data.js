// Results: Table 2 of arXiv 2605.15109v1, accuracy and share of changed answers in %, on 25 questions.
window.DATA = {
  systems: ['Agentic GraphRAG', 'Evidence first', 'Visited only', 'GraphRAG (no agent)'],
  base: [76, 80, 72, 60],
  conditions: [
    { id: 'base', name: 'Nothing changed', acc: [76, 80, 72, 60],
      text: 'The baseline. The agent explores the full graph, answers, and cites a few of the entities it visited.' },
    { id: 'cited', name: 'Remove cited', group: 'Are citations necessary?', acc: [36, 32, 40, 28], chg: [76, 72, 68, 80],
      text: 'Every entity the agent cited is gone. Accuracy falls by 32 to 48 points, so the citations point to evidence that matters. Still, 28 to 40% of answers are correct without it.' },
    { id: 'random', name: 'Remove random', acc: [84, 76, 80, 58.7], chg: [30.7, 30.7, 36, 53.3],
      text: 'The control: the same number of entities, chosen at random among the uncited ones. Accuracy barely drops and sometimes rises, so the loss above is not just damage to the graph.' },
    { id: 'iso', name: 'Keep only cited', group: 'Are they sufficient?', acc: [68, 28, 24, 48], chg: [40, 68, 80, 36],
      text: 'Only the cited entities remain. If citations told the full story, accuracy would hold. It falls for every system, by 48 to 52 points for the two agents with citation rules.' },
    { id: 'text', name: 'Keep structure, hide text', acc: [72, 60, 64, 60], chg: [20, 36, 40, 24],
      text: 'The graph is whole again, but only cited entities have readable text. Accuracy recovers for every system. Structure helps even when its text cannot be read.' },
    { id: 'rem', name: 'Remove visited, uncited', group: 'Do uncited visits matter?', acc: [68, 68, 60, 56], chg: [32, 36, 44, 28],
      text: 'Entities the agent visited but never cited are gone. Accuracy drops by 4 to 12 points, although nothing it cited was touched.' },
    { id: 'mask', name: 'Mask visited, uncited', acc: [72, 60, 52, 40], chg: [40, 48, 52, 72],
      text: 'The same entities stay in place, but their text and metadata are hidden. Accuracy drops by 4 to 20 points.' }
  ],
  // Illustrative graph: [x, y, kind], c = cited, v = visited but not cited, n = not visited
  nodes: [
    [70, 215, 'v'], [150, 150, 'v'], [160, 275, 'v'], [240, 95, 'v'], [245, 200, 'v'], [235, 340, 'v'],
    [330, 140, 'c'], [335, 250, 'v'], [320, 345, 'v'], [425, 205, 'c'], [420, 300, 'v'], [325, 45, 'v'],
    [60, 90, 'n'], [150, 45, 'n'], [50, 330, 'n'], [135, 385, 'n'], [420, 60, 'n'], [500, 120, 'n'],
    [520, 260, 'n'], [500, 355, 'n'], [410, 390, 'n'], [270, 400, 'n'], [530, 190, 'n'], [30, 150, 'n']
  ],
  path: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [3, 6], [3, 11], [4, 7], [5, 8], [7, 9], [7, 10], [6, 9]],
  links: [[12, 1], [12, 13], [13, 3], [14, 2], [14, 15], [15, 5], [16, 11], [16, 17], [17, 6], [18, 9], [18, 10], [19, 10], [19, 20], [20, 8], [21, 5], [21, 8], [22, 9], [22, 17], [23, 0], [23, 12], [4, 2], [16, 6]],
  random: [8, 17]
};
