# Resource Management Frontend – Implementation Plan

## Goal

Build a reusable, configuration-driven resource management system that supports
CRUD operations for multiple resources with minimal code duplication.

The system should support:

- Dynamic resource listing and tables.
- Create, update, and delete operations.
- Dynamic forms.
- Form validation.
- Relationships between resources.
- Sorting, filtering, and pagination.
- Custom fields and resource-specific components.
- Reusable UI components.

## Technology Stack

| Technology      | Responsibility                           |
| --------------- | ---------------------------------------- |
| Next.js         | Frontend framework                       |
| Refine          | Resource management and CRUD operations  |
| TanStack Table  | Table rendering and management           |
| React Hook Form | Form state management                    |
| Zod             | Form validation                          |
| shadcn/ui       | UI components                            |
| TanStack Query  | Server-state management (through Refine) |

---

# Phase 1: Project Setup

### Step 1.1 – Initialize the project

- Create the Next.js project.
- Configure TypeScript.
- Configure Tailwind CSS.
- Install and configure shadcn/ui.

### Step 1.2 – Install dependencies

Install:

- `@refinedev/core`
- `@refinedev/nextjs-router`
- `@refinedev/react-hook-form`
- `@tanstack/react-table`
- `react-hook-form`
- `zod`
- `@hookform/resolvers`

Install any additional Refine packages required by the chosen integrations.

### Step 1.3 – Configure Refine

- Set up the Refine provider.
- Configure the router integration.
- Register resources.
- Configure notifications and error handling.
- Set up the application layout and navigation.

**Expected result:** A working Next.js application with Refine configured.

---

# Phase 2: Backend Integration

### Step 2.1 – Implement the Data Provider

Create a custom Refine data provider that communicates with the existing Express backend.

Implement:

- `getList`
- `getOne`
- `create`
- `update`
- `deleteOne`
- `getApiUrl`

### Step 2.2 – Implement Query Mapping

Map Refine query parameters to backend API parameters.

Support:

- Pagination.
- Sorting.
- Filtering.
- Search.
- Relations and population where supported.

### Step 2.3 – Standardize API Responses

Define consistent response structures for:

- List responses.
- Single-resource responses.
- Create/update responses.
- Delete responses.
- Validation errors.

### Step 2.4 – Handle API Errors

- Map backend validation errors to frontend errors.
- Handle unauthorized requests.
- Handle network errors.
- Display meaningful error notifications.

**Expected result:** Refine can communicate with all backend resource endpoints through one reusable data provider.

---

# Phase 3: Resource Configuration System

### Step 3.1 – Define Resource Configuration Types

Create TypeScript types for resource configuration.

A resource configuration should describe:

- Resource name.
- Display name.
- API endpoint.
- Table columns.
- Form fields.
- Validation schema.
- Initial/default values.
- Resource-specific actions.
- Optional custom components.

### Step 3.2 – Define Field Types

Implement support for:

- Text.
- Email.
- Password.
- Number.
- Boolean.
- Date.
- DateTime.
- Select.
- Multi-select.
- Relation.
- Textarea.
- Custom components.

### Step 3.3 – Create Resource Registry

Create a central registry containing all resource configurations.

Example:

```text
resources/
├── employees/
│   ├── config.ts
│   └── schema.ts
├── departments/
│   ├── config.ts
│   └── schema.ts
├── shifts/
│   ├── config.ts
│   └── schema.ts
└── index.ts
```

### Step 3.4 – Register Resources with Refine

Use the resource registry to dynamically register resources with Refine.

**Expected result:** Adding a new resource requires defining its configuration and validation schema rather than creating an entire CRUD page.

---

# Phase 4: Generic Table System

### Step 4.1 – Create ResourceTable

Build a reusable table component using TanStack Table.

It should accept:

- Resource configuration.
- Data.
- Loading state.
- Pagination state.
- Sorting state.
- Filtering state.

### Step 4.2 – Implement Dynamic Columns

Generate TanStack Table column definitions from resource configuration.

Support:

- Custom headers.
- Nested properties.
- Custom cell rendering.
- Formatting.
- Hidden columns.
- Actions column.

### Step 4.3 – Implement Table Features

Add:

- Server-side pagination.
- Server-side sorting.
- Server-side filtering.
- Search.
- Row selection.
- Column visibility.
- Loading skeletons.
- Empty states.

### Step 4.4 – Implement Resource Actions

Add reusable actions:

- View.
- Edit.
- Delete.

Support confirmation dialogs for destructive actions.

**Expected result:** Every resource can use the same table component with different column configurations.

---

# Phase 5: Generic Form System

### Step 5.1 – Create ResourceForm

Build a reusable form using React Hook Form.

The form should accept:

- Resource configuration.
- Zod validation schema.
- Default values.
- Initial values for editing.
- Submit callback.

### Step 5.2 – Create Dynamic Field Renderer

Build a component that renders the correct UI field based on its configuration type.

Example:

```text
Field Type       Component
--------------------------------
text             Input
email            Input
number           Input
boolean          Switch
date             DatePicker
select           Select
multi-select     MultiSelect
textarea         Textarea
relation         RelationSelect
custom           CustomComponent
```

### Step 5.3 – Implement Validation

Use Zod with `zodResolver`.

Support:

- Required fields.
- Minimum/maximum lengths.
- Email validation.
- Number constraints.
- UUID validation.
- Custom validation.
- Conditional validation.
- Field-level error messages.

Keep validation schemas separate for each resource.

### Step 5.4 – Implement Relationship Fields

Create reusable relation components.

Support:

- Fetching options from another resource.
- Searchable selects.
- Async loading.
- Single relations.
- Multiple relations.
- Display labels.
- Saving relation IDs.

### Step 5.5 – Support Custom Fields

Allow resources to provide custom React components for fields that cannot be represented by standard field types.

**Expected result:** One form component can handle create and update operations for all resources.

---

# Phase 6: Generic CRUD Pages

### Step 6.1 – Create ResourceList Page

Combine:

- Resource configuration.
- Refine `useTable`.
- Generic ResourceTable.
- Create button.
- Resource actions.

### Step 6.2 – Create ResourceCreate Page

Combine:

- Resource configuration.
- ResourceForm.
- Refine `useCreate`.

### Step 6.3 – Create ResourceEdit Page

Combine:

- Resource configuration.
- Refine `useOne` or the appropriate record-loading integration.
- ResourceForm.
- Refine `useUpdate`.

### Step 6.4 – Create ResourceShow Page (Optional)

Implement a reusable detail page for viewing resource information.

### Step 6.5 – Configure Dynamic Routing

Use resource names to resolve the appropriate configuration and render the corresponding generic page.

**Expected result:** All resources share the same CRUD page implementation.

---

# Phase 7: Advanced Features

Implement these features after the basic CRUD system is working.

### Step 7.1 – Advanced Table Features

- Column reordering.
- Column resizing.
- Export to CSV/Excel.
- Saved filters.
- Advanced search.
- Bulk actions.

### Step 7.2 – Advanced Forms

- Conditional fields.
- Dynamic form sections.
- Nested forms.
- Array fields.
- File uploads.
- Custom validation.
- Dependent fields.

### Step 7.3 – Resource Relationships

- Nested resource views.
- Related records.
- Many-to-many relationships.
- Relation management.

### Step 7.4 – Permissions

- Hide actions based on permissions.
- Restrict create/update/delete operations.
- Support role-based access control.

---

# Phase 8: Testing and Optimization

### Step 8.1 – Test the Generic Components

- Test different resource configurations.
- Test different field types.
- Test validation.
- Test relationships.
- Test CRUD operations.

### Step 8.2 – Test Real Resources

Start with:

1. Departments.
2. Employees.
3. Shifts.

These resources will help verify simple fields, relationships, and more complex forms.

### Step 8.3 – Optimize

- Avoid unnecessary rendering.
- Use server-side pagination and filtering.
- Cache relation options.
- Reuse resource configurations.
- Handle loading and error states consistently.

---

# Recommended Implementation Order

| Order | Phase                    | Priority  |
| ----- | ------------------------ | --------- |
| 1     | Project Setup            | Essential |
| 2     | Backend Integration      | Essential |
| 3     | Resource Configuration   | Essential |
| 4     | Generic Table System     | Essential |
| 5     | Generic Form System      | Essential |
| 6     | Generic CRUD Pages       | Essential |
| 7     | Advanced Features        | Later     |
| 8     | Testing and Optimization | Essential |

## Important Architectural Decisions

1. **Keep validation schemas separate from UI configurations.**
   Zod schemas should be the source of truth for validation.

2. **Use Refine for CRUD and server-state management.**
   Avoid implementing another data-fetching and caching layer.

3. **Use TanStack Table for table rendering.**
   Refine's `useTable` can provide the data and pagination integration.

4. **Keep field rendering extensible.**
   Standard fields should be configuration-driven, while complex fields should support custom components.

5. **Use TypeScript generics wherever possible.**
   Preserve resource-specific types throughout the configuration, table, and form layers.

6. **Do not overcomplicate the configuration system.**
   Start with simple field and column definitions, then introduce advanced configuration options
   when actual resources require them.

## Final Target

After completing the implementation, adding a new resource should ideally require only:

1. Defining its Zod schema.
2. Defining its resource configuration.
3. Registering it with Refine.

The generic system should automatically provide its listing,
table, create form, update form, validation, and delete functionality.
