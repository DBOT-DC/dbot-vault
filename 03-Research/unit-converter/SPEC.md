# Unit Converter - SPEC.md

## Overview

**Project Name:** DBOT Unit Converter  
**Type:** Single-page web tool (single HTML file)  
**Purpose:** Quick, instant unit conversions with DBOT branding  
**Target Users:** General users needing fast kg↔lbs and °C↔°F conversions

---

## Features

### Core Features

| Feature | Description |
|---------|-------------|
| **kg ↔ lbs Converter** | Bidirectional conversion between kilograms and pounds |
| **°C ↔ °F Converter** | Bidirectional conversion between Celsius and Fahrenheit |
| **Instant Conversion** | Results update live as user types (no submit button) |
| **Bidirectional Input** | User can type in either field and get the converted value |

### Conversion Formulas

```
kg to lbs:    lbs = kg × 2.20462
lbs to kg:    kg = lbs / 2.20462

C to F:       F = (C × 9/5) + 32
F to C:       C = (F - 32) × 5/9
```

---

## Design Specification

### Brand Colors (DBOT)

| Element | Color | Hex |
|---------|-------|-----|
| Primary (Purple) | Electric Purple | #8B5CF6 |
| Secondary (Cyan) | Bright Cyan | #06B6D4 |
| Background | Dark | #0f0f23 |
| Card Background | Dark Purple | #1a1a2e |
| Text Primary | White | #ffffff |
| Text Secondary | Light Gray | #a0a0b0 |
| Border | Subtle | #2a2a4e |

### Typography

- **Font:** System font stack (sans-serif) for zero dependencies
- **Headings:** Bold, 1.5rem
- **Labels:** Regular, 0.875rem
- **Input Text:** 1.25rem for easy reading

### Layout

- Centered card layout
- Max-width: 480px
- Padding: 24px
- Border-radius: 12px
- Subtle box-shadow for depth

### Component Styling

| Component | Style |
|-----------|-------|
| **Cards** | Rounded corners, dark background, subtle border |
| **Inputs** | Full-width, dark background, colored border on focus |
| **Labels** | Positioned above inputs, secondary text color |
| **Headers** | DBOT purple with cyan accent underline |

---

## Technical Approach

### Stack

- **Single HTML file** - No external dependencies
- **Inline CSS** - All styles in <style> tag
- **Inline JavaScript** - All logic in <script> tag
- **No frameworks** - Vanilla JS only

### Architecture

```
┌─────────────────────────────────────┐
│           Unit Converter            │
│         (Single HTML File)          │
├─────────────────────────────────────┤
│  ┌─────────────────────────────┐    │
│  │    kg ↔ lbs Converter       │    │
│  │  [kg input] ↔ [lbs input]   │    │
│  └─────────────────────────────┘    │
│  ┌─────────────────────────────┐    │
│  │    °C ↔ °F Converter        │    │
│  │  [°C input] ↔ [°F input]    │    │
│  └─────────────────────────────┘    │
└─────────────────────────────────────┘
```

### JavaScript Logic

1. **Event Listeners** - input event on both fields in each converter pair
2. **Parsing** - Parse input as float, handle empty/invalid gracefully
3. **Calculation** - Apply conversion formula
4. **Output** - Update the opposite field with result
5. **Decimal Precision** - Round to 4 decimal places for kg/lbs, 2 for temp

### Edge Case Handling

| Case | Behavior |
|------|----------|
| Empty input | Clear the other field |
| Non-numeric | Ignore, don't update |
| Very large numbers | Display as-is (no overflow) |
| Negative numbers | Allow (valid for temps) |

---

## Milestones

### Milestone 1: Project Setup ✅
- [x] Create SPEC.md
- [x] Define folder structure: ~/Documents/DBOT-Vault/03-Research/unit-converter/
- [x] Document all features and acceptance criteria

### Milestone 2: Design & Branding
- [ ] Create HTML file with DBOT color scheme
- [ ] Build responsive card-based layout
- [ ] Style inputs with focus states
- [ ] Add DBOT branding (title, colors)

### Milestone 3: Implementation & Testing
- [ ] Implement kg↔lbs converter with instant updates
- [ ] Implement °C↔°F converter with instant updates
- [ ] Test all conversion directions
- [ ] Verify no console errors
- [ ] Test edge cases (empty, non-numeric, negative)

---

## Acceptance Criteria

| # | Criteria | Test Method |
|---|----------|-------------|
| 1 | Page loads with DBOT purple/cyan theme | Visual inspection |
| 2 | Two converter sections visible | Visual inspection |
| 3 | Typing in kg field updates lbs field instantly | Manual test |
| 4 | Typing in lbs field updates kg field instantly | Manual test |
| 5 | Typing in °C field updates °F field instantly | Manual test |
| 6 | Typing in °F field updates °C field instantly | Manual test |
| 7 | Empty input clears paired field | Manual test |
| 8 | Non-numeric input is ignored | Manual test |
| 9 | Conversions are mathematically correct | Verify: 1kg=2.2046lbs, 0°C=32°F, 100°C=212°F |
| 10 | Single HTML file, no external dependencies | Check file structure |
| 11 | No console errors | Browser dev tools |
| 12 | Responsive on mobile (min 320px width) | Resize browser |

---

## File Structure

```
~/Documents/DBOT-Vault/03-Research/unit-converter/
├── SPEC.md              # This specification
└── index.html           # The converter (to be created)
```

---

## Reference: Conversion Verification

| Input | Expected Output |
|-------|----------------|
| 1 kg | 2.2046 lbs |
| 100 kg | 220.462 lbs |
| 1 lb | 0.4536 kg |
| 100 lbs | 45.3592 kg |
| 0 °C | 32 °F |
| 100 °C | 212 °F |
| 32 °F | 0 °C |
| 212 °F | 100 °C |
| -40 °C | -40 °F (special case: same value) |
