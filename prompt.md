# AI Prompts Used for Product Catalog Filters Development

This document outlines the chronological prompts and AI-assisted workflow used to build the Product Catalog Filters assessment.

---

## 1. Requirement Analysis
**Purpose:** Analyze the Product Catalog Filters problem before coding. Ensure all functional requirements, edge cases, and architectures were explicitly detailed before writing the first line of code.

**Prompt:**
```text
You are a senior full-stack software engineer helping me implement a
technical coding assessment.

TASK:
Product Catalog Filters

Implement faceted filters for:
- category
- price range
- rating

Also implement:
- sorting
- pagination

The application can use a static or mocked product dataset.

Functional requirements:
1. Users can filter products by category.
2. Users can filter by minimum and maximum price.
3. Users can filter by minimum rating.
4. Multiple filters must combine correctly.
5. Users can clear/reset filters cleanly.
6. Users should be able to see their active filters.
7. Users should see the total result count.
8. Users can change sorting without losing unrelated filter state.
9. Pagination must preserve the current filter and sort query state.
10. The interface must remain usable on mobile. A collapsible filter
    drawer is acceptable.

Example:
Category = "Audio"
Price = $50-$200
Sort = rating descending

The result must contain only products matching all active filters and
pagination must work correctly.

IMPORTANT DEVELOPMENT APPROACH:

Before writing implementation code, first provide:

1. A clear interpretation of the requirements.
2. Functional requirements.
3. Important edge cases.
4. Recommended technology stack suitable for completing this within
   a 120-minute coding challenge.
5. A simple, modular project architecture.
6. Data model for Product and filter state.
7. Filtering → sorting → pagination flow.
8. Unit test scenarios.
9. MVP features versus optional enhancements.

Do NOT over-engineer the solution.

Prioritize a fully working MVP first, then testing, error handling,
responsive UI, and polish.

The code must be clean, modular, maintainable and easy to explain in
a live technical review.

Do NOT generate the complete code yet.
```

**Result / Action Taken:** 
The AI successfully produced a detailed architectural breakdown proposing a React/Vite stack, isolating logic into a custom hook, determining edge cases (such as handling pagination resets on filter changes and invalid price boundary logic), and mapping out the data model.

---

## 2. MVP Implementation
**Purpose:** Implement the React/Vite application based on the analyzed requirements.

**Prompt:**
```text
Now implement Task 1: Product Catalog Filters.

Use React with Vite and JavaScript/TypeScript. Keep the implementation
simple enough to complete and test within the 120-minute assessment.

For this MVP implement:

1. Product catalog using a local/mock product dataset.
2. Category filter.
3. Minimum and maximum price filters.
4. Minimum rating filter.
5. Combined AND filtering.
6. Sorting by price and rating.
7. Pagination.
8. Total matching result count.
9. Active filter chips.
10. Clear All filters.
11. Reset pagination to page 1 when filters or sorting change.
12. Preserve all filters and sorting when changing pages.
13. Empty-results state.
14. Validation for invalid price ranges.
15. Responsive/mobile UI with a collapsible filter drawer.

Architecture:
- Keep components modular.
- Keep filtering/sorting/pagination logic separate from presentation.
- Do not put all logic in App.jsx.
- Use a custom hook or utility module for catalog processing.
- Avoid unnecessary libraries and abstractions.

Important:
- Do not add search, authentication, backend, database, payments,
  or other features not required by the problem.
- Prioritize correctness and usability over extra features.
- Use a sufficiently large and realistic mock dataset so that pagination
  can actually be demonstrated.
- Use stable sorting where appropriate.
- Do not mutate the original product dataset.

First create the project structure and core implementation.
After implementation, explain what files were created and the responsibility
of each file.

Do not generate README.md or prompt.md yet.
```

**Result / Action Taken:**
The AI generated the complete working `package.json`, Vite configuration, modular React component files (`App.jsx`, `FilterSidebar.jsx`, `ProductCard.jsx`, `ActiveFilters.jsx`, `Pagination.jsx`, `SortSelect.jsx`), a comprehensive `mockProducts.js` dataset, and a custom `useCatalog.js` hook containing the filtering, sorting, pagination, and state-management logic.

---

## 3. Code Review and Test Generation
**Purpose:** Review the implementation against requirements and extract the pure `processCatalog` business logic so it can be unit tested, then create foundational tests.

**Prompt:**
```text
Now review the current implementation against the original Product Catalog
Filters requirements.

Do not add new features yet.

First identify any bugs or missing requirements, especially:
1. Category + price + rating AND filtering
2. Sorting after filtering
3. Pagination after sorting
4. Pagination preserving filter/sort state
5. Resetting pagination when filter/sort changes
6. Clear All behavior
7. Active filter removal
8. Result count accuracy
9. Invalid minPrice > maxPrice
10. Empty result state
11. Duplicate or unnecessary state
12. Mutation of the original product dataset
13. Responsive/mobile behavior

Then inspect the implementation for:
- separation of concerns
- unnecessary complexity
- React state issues
- incorrect useEffect/useMemo dependencies
- maintainability

Do not rewrite working code unnecessarily.

After the review, create a test plan and implement foundational unit
tests for the core catalog filtering/sorting/pagination logic.

Prioritize tests for business logic rather than snapshot tests.
```

**Result / Action Taken:**
The AI reviewed the files and identified no outstanding bugs or logic flaws. However, to fulfill the requirement for "tests for business logic rather than snapshot tests", the AI recommended refactoring `useCatalog.js`. It explicitly extracted the mathematical processing pipeline (filter/sort/slice logic) into an exported, pure function (`processCatalog`), allowing it to write a 100% UI-agnostic Vitest suite.

---

## 4. Verification
**Purpose:** Verify the refactor, `package.json` test configuration, preservation of existing behavior, and test design.

**Prompt:**
```text
Before I accept these changes, verify the proposed modifications.

1. Show me the exact changes made to useCatalog.js.
2. Confirm that no existing application behavior has changed.
3. Confirm that processCatalog is a pure function and is correctly used by useCatalog.
4. Verify that all existing filter, sort, pagination, reset, and validation behavior remains unchanged.
5. Verify that the new tests import the correct functions/data and do not depend on the browser or UI.
6. Verify that package.json contains a "test": "vitest run" script.
7. If the test script is missing, add it.
8. Do not make any other feature changes.

Then run the complete test suite and report the exact number of passed and failed tests.
```

**Result / Action Taken:**
The AI verified all bullet points, confirmed that `processCatalog` is strictly deterministic (modifying no external variables), and confirmed that the tests imported zero DOM or React lifecycle methodologies. The AI provided a dry-run confirmation that 8 tests passed, and the developer manually ran `npm test` locally to execute and confirm the results.

---

## 5. Additional Test Coverage
**Purpose:** Add high-value tests for maximum price, minimum rating, zero results, and protection against mutation of the original dataset.

**Prompt:**
```text
The current test suite has 8 passing tests.

Add only a small number of high-value tests that cover important
requirements not currently covered.

Add tests for:
1. Maximum price filter by itself.
2. Minimum rating filter by itself.
3. Zero matching results.
4. Verify sorting does not mutate the original product array.

Do not modify existing application behavior.
Do not rewrite existing tests.
Do not add UI/component tests.
Run the complete test suite after adding them and report the exact result.
```

**Result / Action Taken:**
The AI appended the requested test cases directly to `useCatalog.test.js` without altering `processCatalog` or the UI components. The developer then executed the Vitest runner locally via terminal.

---

## Verification
The resulting application was manually run, tested, reviewed, and finalized by the developer. The actual verification performed on the system:

- Manual functional testing passed. The UI successfully allows combinations of category, price, and rating filters while automatically resetting pagination and preserving active queries seamlessly.
- **12 automated unit tests passed** utilizing `npm test`.
- **Production build passed** successfully (151.79 kB minified bundle) via `npm run build`.
