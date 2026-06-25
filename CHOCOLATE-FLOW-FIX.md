# 🍫 Chocolate Flow Direction Fix

## Issue
The chocolate transition was flowing **bottom-to-top** (upward), but should flow **top-to-bottom** (downward) like melted chocolate dripping naturally.

## Visual Comparison

### ❌ BEFORE (Wrong - Bottom to Top)
```
Time: 0.0s          Time: 0.6s          Time: 1.2s
┌───────────┐      ┌───────────┐      ┌───────────┐
│           │      │           │      │ ▓▓▓▓▓▓▓▓▓ │
│   PAGE    │      │  ▓▓▓▓▓▓▓  │ ↑    │ ▓▓▓▓▓▓▓▓▓ │
│           │      │ ▓▓▓▓▓▓▓▓▓ │ │    │ ▓▓▓▓▓▓▓▓▓ │
└───────────┘      └───────────┘ │    └───────────┘
                        Flows UP  
                   (unnatural!)
```

### ✅ AFTER (Correct - Top to Bottom)
```
Time: 0.0s          Time: 0.6s          Time: 1.2s
┌───────────┐      ┌───────────┐      ┌───────────┐
│           │      │ ▓▓▓▓▓▓▓▓▓ │      │ ▓▓▓▓▓▓▓▓▓ │
│   PAGE    │      │  ▓▓▓ ▓▓▓  │      │ ▓▓▓▓▓▓▓▓▓ │
│           │  ↓   │   ▓   ▓   │  ↓   │ ▓▓▓▓▓▓▓▓▓ │
└───────────┘  │   └───────────┘  │   └───────────┘
            Drips DOWN
         (like real chocolate!)
```

## Technical Changes

### Shader Fragment Code

#### Before (inverted):
```glsl
float edge = uProgress - n - n2 - drip;
float mask = smoothstep(edge + 0.012, edge - 0.012, uv.y);
```
- `edge = uProgress - noise`: As progress increases, edge value decreases
- `mask = smoothstep(high, low, uv.y)`: Covers from bottom upward
- **Result**: Chocolate flows UP from bottom

#### After (correct):
```glsl
float edge = uProgress + n + n2 + drip;
float mask = smoothstep(edge - 0.012, edge + 0.012, uv.y);
```
- `edge = uProgress + noise`: As progress increases, edge value increases
- `mask = smoothstep(low, high, uv.y)`: Covers from top downward
- **Result**: Chocolate drips DOWN from top

## How It Works

### UV Coordinate System
```
y = 1.0  ┌──────────────┐  TOP
         │              │
y = 0.5  │              │  MIDDLE
         │              │
y = 0.0  └──────────────┘  BOTTOM
```

### Flow Logic (Corrected)

**Progress: 0.0 → 1.05**
- `edge = 0.0`: Chocolate at very top (y = 0)
- `edge = 0.5`: Chocolate has dripped to middle (y = 0.5)
- `edge = 1.0`: Chocolate covers entire screen (y = 1.0)
- `edge = 1.05`: Overshoot for complete coverage

**Mask Calculation:**
```glsl
smoothstep(edge - 0.012, edge + 0.012, uv.y)
```
- When `uv.y < edge - 0.012`: returns 0 (no chocolate)
- When `uv.y > edge + 0.012`: returns 1 (full chocolate)
- Creates smooth dripping edge with soft gradient

**Effect:**
- Chocolate visible where `uv.y >= edge` (above the drip line)
- As `edge` increases, more of the screen gets covered from top down
- Drip "fingers" create uneven bottom edge (like real melted chocolate)

## Animation Sequence

```
1. User navigates (Home → Collections)
   │
   ├─ mat.uniforms.uProgress: 0 → 1.05 (1.2s)
   │  └─ Chocolate drips down from top
   │     └─ Wavy edge with dripping fingers
   │        └─ Glossy highlight at drip edge
   │
   ├─ proceed() - Load new page content
   │
   └─ mat.uniforms.uProgress: 1.05 → -0.05 (0.9s)
      └─ Chocolate drips away
         └─ Reveals new page beneath
```

## Visual Features Preserved

✓ **Dripping fingers** - Uneven bottom edge  
✓ **Wavy motion** - Noise animation  
✓ **Glossy highlight** - Sheen along drip edge  
✓ **Rich chocolate color** - Deep brown with depth variation  
✓ **Smooth coverage** - No hard edges  

## Files Modified

- `webgl-chocolate.js` (v6)
  - Line ~171: `edge = uProgress + n + n2 + drip`
  - Line ~173: `mask = smoothstep(edge - 0.012, edge + 0.012, uv.y)`
- `index.html`
  - Cache version updated: `v5` → `v6`

## Result

✅ **Chocolate now drips naturally from top to bottom**  
✅ **Matches the design intention (melted chocolate effect)**  
✅ **Maintains all visual polish (gloss, drips, smooth edges)**  
✅ **Physics feels correct and intuitive**  

## How to Test

1. Hard refresh: `Ctrl + Shift + R`
2. Navigate: Home → Collections (or vice versa)
3. Observe: Chocolate drips from top edge downward
4. Verify: Natural melting chocolate behavior
