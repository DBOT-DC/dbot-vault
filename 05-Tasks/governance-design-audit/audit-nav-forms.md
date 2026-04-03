# Navigation & Forms Audit

## Navigation Issues

| Page | Element | Issue | Fix |
|------|---------|-------|-----|
| All pages | GovernanceNav | **Missing active link state** - Nav links don't indicate which page is currently active | ✅ FIXED - Added `usePathname()` and active link detection |
| All pages | GovernanceNav | **No mobile menu** - Nav uses `hidden md:flex` but lacks mobile hamburger menu | ⚠️ NOT FIXED - Requires more complex implementation |

## Form Issues

| Page | Element | Issue | Fix |
|------|---------|-------|-----|
| `src/components/ui/input.tsx:14` | Input | **Uses CSS variables** (`border-input`, `bg-background`, `ring-ring`) instead of explicit Tailwind classes | ✅ FIXED - Changed to `border-gray-700 bg-gray-800 text-white placeholder:text-gray-500 focus:ring-purple-500` |
| `src/components/ui/textarea.tsx:16` | Textarea | **Uses CSS variables** same as Input | ✅ FIXED - Changed to `border-gray-700 bg-gray-800 text-white placeholder:text-gray-500 focus:ring-purple-500` |
| `src/components/ui/input.tsx:14` | Input | **Missing placeholder color** - `placeholder:text-muted-foreground` uses CSS variable | ✅ FIXED - Changed to `placeholder:text-gray-500` |
| `src/components/ui/textarea.tsx:16` | Textarea | **Same placeholder issue** | ✅ FIXED - Changed to `placeholder:text-gray-500` |

## Dialog/Modal Issues

| Page | Element | Issue | Fix |
|------|---------|-------|-----|
| `src/components/ui/dialog.tsx:24` | DialogOverlay | ✅ Uses `bg-black/80` - CORRECT | None needed |
| `src/components/ui/dialog.tsx:32` | DialogContent | **Wrong background** - Uses `bg-background` CSS variable | ✅ FIXED - Changed to `bg-gray-900` |
| `src/components/ui/dialog.tsx:32` | DialogContent | **Wrong border** - Missing `border-purple-500` | ✅ FIXED - Added `border border-purple-500` |
| `src/components/ui/dialog.tsx:32` | DialogContent | **Wrong radius** - Uses `rounded-lg` | ✅ FIXED - Changed to `rounded-xl` |
| `src/components/ui/dialog.tsx:32` | DialogContent | **Close button** - Missing `focus:outline-none` for accessibility | ✅ FIXED - Added `focus:outline-none disabled:pointer-events-none` |
| `src/components/ui/dialog.tsx:44` | DialogTitle | **Text color** - Uses default text, should be white | ✅ FIXED - Added `text-white` |
| `src/components/ui/dialog.tsx:70` | DialogDescription | **Text color** - Uses `text-muted-foreground` CSS variable | ✅ FIXED - Changed to `text-gray-400` |

## Loading State Issues

| Page | Element | Issue | Fix |
|------|---------|-------|-----|
| `src/app/proposals/new/page.tsx:84` | Loader2 spinner | ✅ Uses `animate-spin` - CORRECT | None |
| `src/app/staking/page.tsx:180` | Loader2 spinner | ✅ Uses `animate-spin text-purple-500` - CORRECT | None |

## Fixes Applied

### 1. Input Component (`src/components/ui/input.tsx`)
**Line 14** - Changed className from:
```tsx
"flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
```
To:
```tsx
"flex h-10 w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
```

### 2. Textarea Component (`src/components/ui/textarea.tsx`)
**Line 16** - Changed className from:
```tsx
"flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
```
To:
```tsx
"flex min-h-[80px] w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-y"
```

### 3. Dialog Overlay (`src/components/ui/dialog.tsx`)
**Line 24** - Already correct: `bg-black/80` ✅

### 4. Dialog Content (`src/components/ui/dialog.tsx`)
**Line 32** - Changed from:
```tsx
className={`fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%] bg-background p-6 shadow-lg rounded-lg w-full max-w-lg ${className || ""}`}
```
To:
```tsx
className={`fixed left-[50%] top-[50%] z-50 translate-x-[-50%] translate-y-[-50%] bg-gray-900 border border-purple-500 p-6 shadow-lg rounded-xl w-full max-w-lg focus:outline-none ${className || ""}`}
```

### 5. Dialog Close Button (`src/components/ui/dialog.tsx`)
**Line 44** - Changed from:
```tsx
className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
```
To:
```tsx
className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 focus:outline-none disabled:pointer-events-none"
```
Also added `text-white` to X icon for visibility.

### 6. Dialog Title (`src/components/ui/dialog.tsx`)
**Line 63** - Changed from:
```tsx
className={`text-lg font-semibold ${className || ""}`}
```
To:
```tsx
className={`text-lg font-semibold text-white ${className || ""}`}
```

### 7. Dialog Description (`src/components/ui/dialog.tsx`)
**Line 76** - Changed from:
```tsx
className={`text-sm text-muted-foreground ${className || ""}`}
```
To:
```tsx
className={`text-sm text-gray-400 ${className || ""}`}
```

### 8. Navigation Active State (`src/components/governance/GovernanceNav.tsx`)
- Added `usePathname()` import from `next/navigation`
- Created navLinks array with href and label
- Added active link detection: `pathname === link.href || pathname.startsWith(link.href + '/')`
- Applied active styling: `text-white` for active, `text-gray-400 hover:text-white` for inactive

## Sign-off

**Status: APPROVED** (with note)

### Summary:
- ✅ Input/Textarea base components now use consistent explicit Tailwind classes
- ✅ Dialog/Modal styling is now consistent with design system
- ✅ Active navigation state is now visible
- ⚠️ Mobile menu not implemented (requires separate ticket)

### Files Modified:
- `src/components/ui/input.tsx` - Lines 14-18
- `src/components/ui/textarea.tsx` - Lines 16-20
- `src/components/ui/dialog.tsx` - Lines 24, 32, 44, 63, 76
- `src/components/governance/GovernanceNav.tsx` - Full file rewrite
