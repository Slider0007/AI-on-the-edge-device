const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const editSequencePath = path.resolve(__dirname, '../../../sd-card/html/edit_sequence.html');
const html = fs.readFileSync(editSequencePath, 'utf8');

function extractFunction(source, functionName) {
  const start = source.indexOf(`function ${functionName}(`);
  assert.notEqual(start, -1, `${functionName} not found`);

  const openingBrace = source.indexOf('{', start);
  let depth = 0;
  for (let i = openingBrace; i < source.length; i++) {
    if (source[i] === '{') depth++;
    if (source[i] === '}' && --depth === 0) {
      return source.slice(start, i + 1);
    }
  }
  throw new Error(`Could not extract ${functionName}`);
}

const makeXFunction = extractFunction(html, 'makeX_SpaceEquidistant');
const resizeFunction = extractFunction(html, 'onValueManualChangedDx');
const refreshDrawFunction = extractFunction(html, 'RefreshDraw');

function arrange(rois, selectedIndex, selectedX, selectedWidth, spacing) {
  const warnings = [];
  const elements = {
    refx: { value: selectedX },
    space: { value: spacing },
  };
  const context = {
    jsonConfigModifiedDelta: { digit: { sequence: [{ roi: rois.map((roi) => ({ ...roi })) }] } },
    sequenceSelection: { selectedIndex: 0 },
    roiSelected: selectedIndex,
    rect: { startX: selectedX, w: selectedWidth },
    lockSizeDigit: false,
    space: spacing,
    document: { getElementById: (id) => elements[id] },
    firework: { launch: (message) => warnings.push(message) },
  };

  vm.runInNewContext(makeXFunction, context);
  const result = context.makeX_SpaceEquidistant();
  return {
    result,
    rois: context.jsonConfigModifiedDelta.digit.sequence[0].roi,
    anchor: context.rect.startX,
    spacing: context.space,
    elements,
    warnings,
  };
}

function resizeWithSynchronizedSizes(rois, selectedIndex, selectedX, selectedWidth, spacing) {
  const elements = {
    refx: { value: selectedX },
    refy: { value: 10 },
    refdx: { value: selectedWidth },
    refdy: { value: 20 },
    space: { value: spacing },
    saveconfig: { disabled: true },
    digitProcessing: { checked: true },
    showDigitAnalogROI: { checked: false },
    showSelectedROIOnly: { checked: false },
    analogProcessing: { checked: false },
  };
  const drawingContext = {
    clearRect() {},
    drawImage() {},
    strokeRect() {},
    setLineDash() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
  };
  const context = {
    jsonConfigModifiedDelta: { digit: { sequence: [{ roi: rois.map((roi) => ({ ...roi })) }] } },
    sequenceSelection: { selectedIndex: 0 },
    typeSelection: { value: 'digit' },
    roiSelected: selectedIndex,
    rect: { startX: selectedX, startY: 10, w: selectedWidth, h: 20 },
    lockSizeDigit: true,
    lockAspectRatio: false,
    lockSpaceEquidistant: true,
    drag: false,
    space: spacing,
    canvas: { width: 640, height: 480 },
    imageObj: {},
    context: drawingContext,
    document: { getElementById: (id) => elements[id] },
    firework: { launch() {} },
    drawTextBG() {},
    RefreshROI() {},
  };

  vm.runInNewContext(`${makeXFunction}\n${resizeFunction}\n${refreshDrawFunction}`, context);
  context.onValueManualChangedDx();
  return context.jsonConfigModifiedDelta.digit.sequence[0].roi;
}

function assertLayout(rois, spacing) {
  for (let i = 0; i < rois.length; i++) {
    assert.ok(rois[i].x >= 1);
    assert.ok(rois[i].x + rois[i].dx < 640);
    if (i > 0) {
      assert.equal(rois[i].x - (rois[i - 1].x + rois[i - 1].dx), spacing);
    }
  }
}

{
  const result = arrange(
    [{ x: 50, dx: 20 }, { x: 82, dx: 20 }, { x: 114, dx: 20 }],
    1,
    100,
    20,
    12,
  );
  assert.equal(result.result, true);
  assert.deepEqual(result.rois.map((roi) => roi.x), [68, 100, 132]);
  assertLayout(result.rois, 12);
}

{
  const result = arrange(
    [{ x: 50, dx: 20 }, { x: 82, dx: 20 }, { x: 114, dx: 20 }],
    1,
    620,
    20,
    12,
  );
  assert.equal(result.result, true);
  assert.equal(result.anchor, 587);
  assert.deepEqual(result.rois.map((roi) => roi.x), [555, 587, 619]);
  assertLayout(result.rois, 12);
}

{
  const result = arrange([{ x: 10, dx: 300 }, { x: 320, dx: 300 }], 0, 100, 300, 60);
  assert.equal(result.result, true);
  assert.equal(result.spacing, 38);
  assert.equal(result.elements.space.value, 38);
  assert.deepEqual(result.rois.map((roi) => roi.x), [1, 339]);
  assertLayout(result.rois, 38);
}

{
  const result = arrange([{ x: 10, dx: 20 }, { x: 40, dx: 20 }], 0, 100, 30, 10);
  assert.equal(result.result, true);
  assert.deepEqual(result.rois.map((roi) => [roi.x, roi.dx]), [[100, 20], [140, 20]]);
}

{
  const original = Array.from({ length: 7 }, (_, i) => ({ x: 369 + i * 30, dx: 20, y: 10, dy: 20 }));
  const rois = resizeWithSynchronizedSizes(original, 0, 549, 30, 10);
  assert.deepEqual(rois.map((roi) => roi.dx), Array(7).fill(30));
  assert.deepEqual(rois.map((roi) => roi.x), [369, 409, 449, 489, 529, 569, 609]);
  assertLayout(rois, 10);
}

{
  const original = Array.from({ length: 7 }, (_, i) => ({ x: 369 + i * 30, dx: 20, y: 10, dy: 20 }));
  const rois = resizeWithSynchronizedSizes(original, 0, 549, 30, 0);
  assert.deepEqual(rois.map((roi) => roi.dx), Array(7).fill(30));
  assert.deepEqual(rois.map((roi) => roi.x), [429, 459, 489, 519, 549, 579, 609]);
  assertLayout(rois, 0);
}

{
  const original = [{ x: 10, dx: 320 }, { x: 330, dx: 320 }];
  const result = arrange(original, 0, 100, 320, 10);
  assert.equal(result.result, false);
  assert.deepEqual(result.rois, original);
  assert.equal(result.warnings.length, 1);
}

{
  const original = [{ x: 10, dx: 20 }, { x: 40, dx: 20 }];
  const result = arrange(original, 0, 'invalid', 20, 10);
  assert.equal(result.result, false);
  assert.deepEqual(result.rois, original);
  assert.equal(result.warnings.length, 1);
}

console.log('ROI spacing regression checks passed');
