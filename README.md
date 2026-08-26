# Product Catalog Filters

## 1. Overview
The Product Catalog Filters application is a React-based e-commerce storefront interface that allows users to seamlessly browse, filter, sort, and paginate through a collection of products. It solves the problem of discovering specific items in a large dataset by offering robust, combinable criteria while maintaining an intuitive and responsive user experience.

## 2. Features
- **Category filtering**: Filter products by their designated category (e.g., Audio, Laptops, Phones).
- **Minimum/maximum price filtering**: Specify inclusive boundaries for product pricing.
- **Minimum rating filtering**: Find products meeting or exceeding a specific star rating.
- **Combined AND filtering**: Combine multiple filters simultaneously (e.g., Audio AND Price > $100 AND Rating >= 4).
- **Sorting**: Order the filtered results by Relevance (default), Price (Ascending/Descending), or Rating (Ascending/Descending).
- **Pagination**: Navigate through chunks of products without overwhelming the UI.
- **Active filter chips**: Visual indicators of currently applied filters that can be removed individually.
- **Clear All**: Reset the entire filter state to its default in a single click.
- **Result count**: Accurate display of the total number of products matching the current criteria.
- **Empty result state**: A friendly UI treatment when no products match the selected filters.
- **Invalid price validation**: Protection against illogical price boundaries (min > max).
- **Responsive/mobile filter drawer**: A collapsible sidebar tailored for smaller screens.

## 3. Tech Stack
- **React**: Component architecture and state management.
- **Vite**: Fast development server and build tool.
- **Lucide-React**: SVG icon library.
- **Vitest**: Unit testing framework.
- **Vanilla CSS**: Responsive styling and layout.

## 4. Project Structure
- `src/App.jsx`: Main application orchestrator managing the layout and responsive filter drawer state.
- `src/hooks/useCatalog.js`: Core custom hook that manages filter, sort, and pagination state.
- `src/components/`: Directory containing modular UI elements (`ProductCard`, `FilterSidebar`, `ActiveFilters`, `SortSelect`, `Pagination`).
- `src/data/mockProducts.js`: Static dataset of 25 products used for demonstration.
- `src/hooks/useCatalog.test.js`: Vitest test suite for the business logic.

## 5. Architecture & Design
- **React Component Structure**: Built with separation of concerns in mind. `App.jsx` handles composition, while individual components like `Pagination.jsx` and `FilterSidebar.jsx` focus strictly on rendering their specific controls.
- **`useCatalog` Hook**: Centralizes the React state (`useState`) for all catalog queries. 
- **`processCatalog` Pure Function**: The mathematical filtering and sorting pipeline is extracted into a 100% pure JavaScript function. This allows the logic to be tested in complete isolation from the DOM or React's lifecycle.
- **Separation of Presentation and Business Logic**: By keeping the pure math in `processCatalog`, components remain strictly presentational, greatly improving maintainability.
- **Order of Operations**: Sorting must occur *after* filtering so we only sort the relevant subset. Pagination must occur *after* sorting so we slice the correct indices of the final ordered list.
- **Immutability**: The original `mockProducts` dataset is never mutated. Operations like `.filter()` return new arrays, and `.sort()` is called on a spread clone (`[...result].sort()`).

## 6. Filtering, Sorting & Pagination Logic
The core processing pipeline executes in this exact order:
1. **Filter**: Iterates the dataset and enforces all active conditions.
2. **Count**: Captures the length of the filtered array for the "Total Results" display.
3. **Sort**: Orders the filtered array based on the selected criteria.
4. **Paginate**: Slices the final sorted array to return only the items for the current page.

**State Reset Behavior**: Whenever a user changes a filter or sort option, the pagination `currentPage` state is intentionally reset to `1`. This prevents out-of-bounds errors (e.g., being on page 5 when a new filter reduces the results to only 2 pages). Conversely, changing pages does not modify filter or sort states.

## 7. Validation & Error Handling
- **Invalid Price Range**: The application actively calculates an `isPriceInvalid` boolean (if `minPrice` > `maxPrice`). When true, the processing pipeline short-circuits and returns an empty array, and the UI safely displays a warning message.
- **Empty-Result Handling**: If the applied filters are too restrictive, the product grid is replaced with a helpful "No products found" state containing a shortcut to clear all filters.

## 8. Testing
The project contains automated unit tests built with **Vitest**.
The suite exclusively targets the pure `processCatalog` business logic. It rigorously tests:
- Default parameters and boundaries.
- Individual and combined filtering behaviors.
- Graceful failure on invalid price inputs.
- Stable sorting directions.
- Array immutability.
- Slicing arithmetic during pagination.

**Verified Result:** 12 tests passed.

## 9. Setup & Running
To get the project running locally, execute the following commands from the root directory:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

To run the automated test suite:
```bash
npm test
```

To build for production:
```bash
npm run build
```

## 10. AI-Assisted Development
Artificial Intelligence was utilized during the development process for:
- Requirement analysis and edge-case identification.
- Architecture brainstorming and project structuring.
- Core implementation assistance.
- Code review and testability refactoring.
- Automated test generation.
- Iterative refinement.

The generated implementation was manually tested, reviewed, and verified to ensure correctness against the original constraints.

## 11. Trade-offs
A static, local `mockProducts.js` dataset was used to satisfy the constraints of this coding assessment. In a real-world scenario, storing and querying hundreds of thousands of products locally in client memory is unscalable. 

## 12. Future Improvements
Reasonable production improvements for a future release include:
- **Persistent Backend/Database**: Storing products in a relational or document database.
- **Server-Side Operations**: Offloading the filtering, sorting, and pagination logic to the backend to support millions of SKUs.
- **URL Query-State Synchronization**: Syncing the filter state to the browser's URL (e.g., `?category=Audio&page=2`) to allow users to bookmark or share exact catalog views.
- **Accessibility Improvements**: Adding robust ARIA labels, focus trapping for the mobile drawer, and keyboard navigation enhancements.
