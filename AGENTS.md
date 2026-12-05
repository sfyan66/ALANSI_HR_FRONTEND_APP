<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Code Quality and Architecture Rules

## 1. Core Philosophy

The primary goal is to write clean, simple, readable, maintainable, and easy-to-understand code.

Always prioritize:

1. **Single Responsibility Principle (SRP):** Every component, function, hook, and module must have one clear responsibility.
2. **Composition over complexity:** Build complex components by composing smaller components.
3. **Readability over fewer files:** Prefer multiple small, well-organized files over large files containing unrelated logic.
4. **Simplicity:** Avoid unnecessary abstractions, complicated implementations, and premature optimization.
5. **Maintainability:** Code should be easy for another developer to understand, modify, debug, and extend.

Do not optimize for fewer files or fewer lines of code at the expense of readability.

---

## 2. Component Design Rules

### 2.1 One Component Per File

- Every `.tsx` file must contain exactly one React component.
- Do not define multiple React components in the same `.tsx` file.
- Export the component from its own file.
- Use named exports by default.

Example:

```tsx
// user-profile.tsx
export const UserProfile = () => {
  return <div>...</div>;
};
```

```tsx
// user-avatar.tsx
export const UserAvatar = () => {
  return <img src="/avatar.png" alt="User" />;
};
```

Never:

```tsx
// user-profile.tsx

const UserAvatar = () => { ... };

const UserInformation = () => { ... };

const UserProfile = () => {
  return (
    <>
      <UserAvatar />
      <UserInformation />
    </>
  );
};
```

### 2.2 One Responsibility Per Component

Every component must have one clearly defined responsibility.

For example, instead of creating one large component responsible for displaying an entire user profile:

```text
UserProfile
├── UserAvatar
├── UserInformation
├── UserContactInformation
├── UserActions
└── UserStatistics
```

Each component handles its own presentation responsibility.

The parent component should primarily compose its children.

### 2.3 Build Small Components First

Always consider whether a component can be divided into smaller components.

For example:

```text
ResourceForm
├── ResourceFormHeader
├── ResourceFormFields
│   ├── FieldRenderer
│   ├── TextField
│   ├── NumberField
│   ├── SelectField
│   └── DateField
├── ResourceFormActions
│   ├── SubmitButton
│   └── CancelButton
└── FormErrorMessage
```

Build the smaller components independently, then compose them into larger components.

Do not put all the JSX, field rendering, validation display, actions, and form logic inside one component.

### 2.4 Avoid Over-Engineering

Component decomposition must improve clarity, not create unnecessary complexity.

- Do not create components for trivial JSX elements without a meaningful reason.
- Do not create wrapper components that only forward props without adding value.
- Do not split tightly coupled, very simple JSX unnecessarily.
- Extract components when they have a distinct responsibility, meaningful reusable behavior, or enough complexity to justify separation.

The objective is meaningful separation, not the maximum possible number of components.

---

## 3. File Size and Complexity

Keep component files small and focused.

Recommended guidelines:

| File size       | Guideline                                   |
| --------------- | ------------------------------------------- |
| 1–50 lines      | Ideal for simple components                 |
| 50–100 lines    | Generally acceptable                        |
| 100–150 lines   | Review for possible decomposition           |
| 150–200 lines   | Strongly consider splitting                 |
| Above 200 lines | Refactor unless there is a justified reason |

These are guidelines, not absolute limits.

A component with 80 lines can still be poorly designed if it has multiple responsibilities.

A component with 120 lines can be acceptable if its logic and presentation form one cohesive responsibility.

Do not artificially split code just to meet a line limit.

---

## 4. One Function Per File

For standalone utility and business-logic files:

- Prefer one exported function per file.
- Avoid defining multiple unrelated exported functions in the same file.
- Keep helper functions private only when they are small, tightly coupled implementation details of the main function.
- If a helper becomes complex or has an independent responsibility, move it into its own file.
- Do not create large utility files containing unrelated functionality.

Use the following function style:

```ts
export const calculateTotal = (values: number[]): number => {
  return values.reduce((total, value) => total + value, 0);
};
```

Prefer arrow functions with named exports.

---

## 5. Separate UI, Logic, and Data Access

Never combine unrelated responsibilities in one component or module.

Follow these boundaries:

### Components

Responsible for:

- Rendering UI.
- Receiving props.
- Handling component-level interactions.
- Composing child components.

### Custom Hooks

Responsible for:

- Reusable React state logic.
- Managing component-related behavior.
- Coordinating hooks and React lifecycle behavior.

### Services

Responsible for:

- Business logic.
- Calculations.
- Data transformations.
- Application workflows.

### Repositories / Data Access

Responsible for:

- Database queries.
- Reading and writing data.
- Database-specific operations.

### Types and Schemas

Responsible for:

- TypeScript types.
- Validation schemas.
- Shared contracts.

Do not put database operations inside UI components.

Do not put JSX inside service or repository files.

Do not mix business logic with presentation logic unnecessarily.

---

## 6. Component Composition

Use composition to build complex interfaces.

Prefer:

```tsx
export const ResourceForm = () => {
  return (
    <Form>
      <ResourceFormHeader />
      <ResourceFormFields />
      <ResourceFormActions />
    </Form>
  );
};
```

Avoid:

```tsx
export const ResourceForm = () => {
  // Hundreds of lines of:
  // State management
  // Field definitions
  // Field rendering
  // Validation
  // Buttons
  // Conditional rendering
  // Error handling
};
```

Parent components should coordinate children rather than implement every detail themselves.

Pass only the props each child needs.

Use composition, children, and context where appropriate instead of unnecessarily passing props through many component layers.

---

## 7. Component Naming and File Naming

Use descriptive names that communicate responsibility.

### Components

- PascalCase for component names.
- kebab-case for component filenames.

Examples:

```text
user-profile.tsx       → UserProfile
user-avatar.tsx        → UserAvatar
resource-form.tsx      → ResourceForm
resource-form-header.tsx → ResourceFormHeader
```

### Hooks

Use the `use` prefix:

```text
use-resource-form.ts
use-resource-filters.ts
use-user-permissions.ts
```

### Services

Use descriptive action-oriented names:

```text
calculate-attendance.ts
generate-report.ts
validate-resource.ts
```

### Types and schemas

Keep types and schemas in dedicated files.

Do not mix unrelated types and validation schemas with component implementations.

---

## 8. State Management

- Keep state as close as possible to the component that uses it.
- Avoid putting all state in parent components.
- Lift state only when multiple components genuinely need to share it.
- Extract complex state management into custom hooks.
- Avoid unnecessary global state.
- Never mutate React state directly.
- Avoid unnecessary `useEffect` usage.
- Do not use `useEffect` for calculations that can be derived during rendering.
- Use memoization only when it provides a real benefit.

---

## 9. Reusability

Before implementing a new component or function:

1. Check whether an existing implementation already provides the required functionality.
2. Reuse existing components when appropriate.
3. Extract genuinely reusable functionality into shared components or utilities.
4. Avoid duplicating complex logic.
5. Do not force unrelated functionality into generic abstractions.

Reusable components should have clear props and predictable behavior.

---

## 10. TypeScript Rules

- Use TypeScript strict typing.
- Avoid `any`.
- Prefer explicit interfaces and types for component props.
- Use discriminated unions when components have different variants.
- Avoid unnecessary type assertions.
- Do not suppress TypeScript errors with `@ts-ignore` or `@ts-nocheck`.
- Keep types close to their relevant feature unless they are genuinely shared.
- Do not mix database models, API response types, and UI types without a clear reason.

Example:

```tsx
interface UserAvatarProps {
  src: string;
  alt: string;
  size?: "small" | "medium" | "large";
}

export const UserAvatar = ({ src, alt, size = "medium" }: UserAvatarProps) => {
  return <img src={src} alt={alt} data-size={size} />;
};
```

---

## 11. Folder Organization

Organize files according to their responsibilities and features.

Example:

```text
components/
├── ui/
│   ├── button.tsx
│   ├── input.tsx
│   └── dialog.tsx
│
├── shared/
│   ├── page-header.tsx
│   └── loading-state.tsx
│
└── resources/
    ├── components/
    │   ├── resource-form.tsx
    │   ├── resource-form-header.tsx
    │   ├── resource-form-fields.tsx
    │   ├── resource-form-actions.tsx
    │   ├── resource-table.tsx
    │   └── resource-table-header.tsx
    │
    ├── hooks/
    │   └── use-resource-form.ts
    │
    ├── services/
    │   └── transform-resource.ts
    │
    └── types/
        └── resource.types.ts
```

Keep related files together.

Do not create deeply nested folders without a practical reason.

---

## 12. Avoid These Patterns

Agents must avoid:

- Giant components responsible for entire pages.
- Multiple components in one `.tsx` file.
- Multiple unrelated exported functions in one utility file.
- Components containing extensive business logic.
- Components directly accessing databases.
- Duplicating complex logic.
- Excessive prop drilling.
- Unnecessary abstractions.
- Overly generic components that are difficult to understand.
- Deeply nested conditional rendering.
- Large inline callbacks containing complex logic.
- Unnecessary state and effects.
- Unnecessary comments that simply explain obvious code.

---

## 13. Required Workflow Before Writing Code

Before implementing a feature:

1. Understand the feature requirements.
2. Inspect the existing project structure.
3. Identify existing reusable components, hooks, services, and utilities.
4. Break the feature into smaller responsibilities.
5. Determine which responsibilities need independent components or functions.
6. Decide where each file belongs.
7. Implement the smaller pieces.
8. Compose them into the parent component.
9. Verify TypeScript types and functionality.
10. Review the implementation for unnecessary complexity.

Do not immediately implement an entire feature in one large component.

---

## 14. Required Workflow After Writing Code

After implementation, review your changes.

Ask:

- Does every component have one clear responsibility?
- Does every `.tsx` file contain only one component?
- Are complex components composed of smaller components?
- Are there files containing too many unrelated functions?
- Is business logic separated from UI?
- Are the components unnecessarily large?
- Is the code easy to understand without extensive explanation?
- Can another developer modify one responsibility without understanding the entire feature?
- Have existing project conventions been respected?

If the answer reveals unnecessary complexity, refactor before considering the task complete.

---

## 15. Most Important Rule

**Never sacrifice code readability and maintainability to reduce the number of files or lines of code.**

The preferred implementation is one where:

- Every file has a clear purpose.
- Every component has one responsibility.
- Every function performs one logical task.
- Large components are composed of smaller components.
- Business logic is separated from UI.
- Code is straightforward to understand.
- Changes can be made independently without affecting unrelated functionality.

Always choose the simplest architecture that maintains these principles.
