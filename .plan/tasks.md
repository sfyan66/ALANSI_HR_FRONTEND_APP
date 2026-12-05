# Resource Management Frontend – Development Tasks

## Phase 1: Project Initialization

### Task 1.1 – Initialize Next.js

- [ ] Create Next.js project with TypeScript.
- [ ] Configure Tailwind CSS.
- [ ] Install and configure shadcn/ui.
- [ ] Configure project aliases (`@/`).
- [ ] Set up the application layout.

### Task 1.2 – Install Dependencies

- [ ] Install `@refinedev/core`.
- [ ] Install Refine Next.js router integration.
- [ ] Install `@tanstack/react-table`.
- [ ] Install `react-hook-form`.
- [ ] Install `zod`.
- [ ] Install `@hookform/resolvers`.

---

## Phase 2: Backend Integration

### Task 2.1 – Define API Types

- [ ] Define generic API response types.
- [ ] Define pagination response types.
- [ ] Define sorting and filtering types.
- [ ] Define API error types.

### Task 2.2 – Create HTTP Client

- [ ] Create a reusable HTTP client.
- [ ] Configure the API base URL.
- [ ] Implement request headers.
- [ ] Implement authentication handling.
- [ ] Implement centralized error handling.

### Task 2.3 – Implement Refine Data Provider

- [ ] Implement `getList`.
- [ ] Implement `getOne`.
- [ ] Implement `create`.
- [ ] Implement `update`.
- [ ] Implement `deleteOne`.
- [ ] Implement `getApiUrl`.
- [ ] Implement query parameter mapping.
- [ ] Test all operations against the Express backend.

**Deliverable:** Working Refine data provider.

---

## Phase 3: Resource Configuration

### Task 3.1 – Define Configuration Types

- [ ] Define `ResourceConfig`.
- [ ] Define `ResourceFieldConfig`.
- [ ] Define `ResourceColumnConfig`.
- [ ] Define `ResourceActionConfig`.
- [ ] Define supported field types.
- [ ] Define custom field component types.

### Task 3.2 – Create Resource Registry

- [ ] Create the resource registry.
- [ ] Implement resource registration.
- [ ] Implement resource lookup by name.
- [ ] Implement resource configuration validation.

### Task 3.3 – Define First Resources

- [ ] Define departments configuration.
- [ ] Define employees configuration.
- [ ] Define shifts configuration.
- [ ] Create separate Zod schemas for each resource.

**Deliverable:** A typed configuration system for all resources.

---

## Phase 4: Generic Field Components

Implement these before creating the generic form.

### Task 4.1 – Basic Fields

- [ ] TextField.
- [ ] EmailField.
- [ ] NumberField.
- [ ] PasswordField.
- [ ] TextareaField.
- [ ] BooleanField.

### Task 4.2 – Selection Fields

- [ ] SelectField.
- [ ] MultiSelectField.
- [ ] RelationField.
- [ ] AsyncRelationField.

### Task 4.3 – Date Fields

- [ ] DateField.
- [ ] DateTimeField.
- [ ] TimeField.

### Task 4.4 – Field Renderer

- [ ] Create a FieldRenderer component.
- [ ] Map field types to components.
- [ ] Integrate fields with React Hook Form.
- [ ] Display validation errors.
- [ ] Support custom field components.

**Deliverable:** A reusable field component library.

---

## Phase 5: Generic Form System

### Task 5.1 – Form Foundation

- [ ] Create ResourceForm component.
- [ ] Integrate React Hook Form.
- [ ] Integrate ajv resolver.
- [ ] Support default values.
- [ ] Support initial values.
- [ ] Support form submission.
- [ ] Handle loading and submitting states.

### Task 5.2 – Dynamic Form Rendering

- [ ] Generate fields from resource configuration.
- [ ] Support field ordering.
- [ ] Support hidden and disabled fields.
- [ ] Support required fields.
- [ ] Support custom labels and descriptions.

### Task 5.3 – Advanced Form Features

- [ ] Conditional fields.
- [ ] Dependent fields.
- [ ] Dynamic array fields.
- [ ] Nested form sections.
- [ ] Custom validation.
- [ ] Custom field components.

### Task 5.4 – Form Testing

- [ ] Test create mode.
- [ ] Test edit mode.
- [ ] Test validation.
- [ ] Test relation fields.
- [ ] Test submission errors.

**Deliverable:** A generic form capable of rendering and validating different resources.

---

## Phase 6: Generic Table System

### Task 6.1 – Table Foundation

- [ ] Create ResourceTable component.
- [ ] Integrate TanStack Table.
- [ ] Generate columns from resource configuration.
- [ ] Implement custom cell rendering.
- [ ] Support nested properties.
- [ ] Add loading state.
- [ ] Add empty state.

### Task 6.2 – Table Features

- [ ] Sorting.
- [ ] Filtering.
- [ ] Global search.
- [ ] Server-side pagination.
- [ ] Column visibility.
- [ ] Row selection.
- [ ] Column formatting.

### Task 6.3 – Table Actions

- [ ] Create reusable action column.
- [ ] Implement view action.
- [ ] Implement edit action.
- [ ] Implement delete action.
- [ ] Implement delete confirmation dialog.
- [ ] Support custom resource actions.

### Task 6.4 – Table Testing

- [ ] Test different column configurations.
- [ ] Test sorting and filtering.
- [ ] Test pagination.
- [ ] Test custom cells.
- [ ] Test row actions.

**Deliverable:** A reusable data table for all resources.

---

## Phase 7: Generic CRUD Operations

### Task 7.1 – Resource List

- [ ] Create ResourceList component.
- [ ] Integrate Refine `useTable`.
- [ ] Connect data to ResourceTable.
- [ ] Add create button.
- [ ] Connect pagination, sorting, and filtering.

### Task 7.2 – Resource Create

- [ ] Create ResourceCreate component.
- [ ] Load resource configuration.
- [ ] Render ResourceForm.
- [ ] Integrate Refine `useCreate`.
- [ ] Handle success and error notifications.
- [ ] Redirect after successful creation.

### Task 7.3 – Resource Edit

- [ ] Create ResourceEdit component.
- [ ] Load record using Refine.
- [ ] Populate form values.
- [ ] Integrate Refine `useUpdate`.
- [ ] Handle success and error notifications.

### Task 7.4 – Resource Delete

- [ ] Integrate Refine `useDelete`.
- [ ] Implement confirmation dialog.
- [ ] Refresh table after deletion.
- [ ] Handle deletion errors.

### Task 7.5 – Resource Show

- [ ] Create generic ResourceShow component.
- [ ] Generate display fields from configuration.
- [ ] Support custom display components.

**Deliverable:** Complete reusable CRUD functionality.

---

## Phase 8: Dynamic Routing and Navigation

- [ ] Configure Refine resources.
- [ ] Create dynamic resource list routes.
- [ ] Create dynamic create routes.
- [ ] Create dynamic edit routes.
- [ ] Create dynamic show routes.
- [ ] Generate sidebar navigation from resource registry.
- [ ] Handle unknown resources.
- [ ] Handle invalid record IDs.

**Deliverable:** Every registered resource automatically gets its CRUD routes and navigation.

---

## Phase 9: Integration and Testing

### Task 9.1 – Test Departments

- [ ] Configure department resource.
- [ ] Test listing.
- [ ] Test creation.
- [ ] Test editing.
- [ ] Test deletion.

### Task 9.2 – Test Employees

- [ ] Configure employee resource.
- [ ] Test relation fields.
- [ ] Test validation.
- [ ] Test CRUD operations.

### Task 9.3 – Test Shifts

- [ ] Configure shift resource.
- [ ] Test complex fields.
- [ ] Test custom components.
- [ ] Test CRUD operations.

### Task 9.4 – Final Improvements

- [ ] Fix TypeScript issues.
- [ ] Fix UI inconsistencies.
- [ ] Improve loading states.
- [ ] Improve error handling.
- [ ] Test responsive layouts.
- [ ] Check performance.

---

## Phase 10: Optional Enhancements

- [ ] CSV/Excel export.
- [ ] Bulk delete.
- [ ] Bulk update.
- [ ] File uploads.
- [ ] Advanced search builder.
- [ ] Saved filters.
- [ ] Role-based permissions.
- [ ] Column reordering.
- [ ] Column resizing.
- [ ] Resource-specific dashboards.

---

# Recommended Coding Order

Follow this exact sequence to avoid implementing components before their dependencies:

1. Project setup.
2. API types and HTTP client.
3. Refine data provider.
4. Resource configuration types.
5. Resource registry.
6. Basic field components.
7. Field renderer.
8. Generic form.
9. Generic table.
10. CRUD operations.
11. Dynamic routing.
12. Navigation.
13. Test departments.
14. Test employees.
15. Test shifts.
16. Advanced features.

# Definition of Done

The project is considered complete when:

- A new resource can be added without creating new CRUD pages.
- Tables are generated from resource configurations.
- Forms are generated from resource configurations.
- Each resource has its own Zod validation schema.
- Relations can load and save related resource IDs.
- Create, read, update, and delete work with the existing Express API.
- Sorting, filtering, and pagination work server-side.
- Resource-specific custom fields are supported.
- TypeScript maintains type safety across the system.
