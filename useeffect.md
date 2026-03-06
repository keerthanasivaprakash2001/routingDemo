# Section 1: useState Questions

1. **What is useState in React and why is it used in functional components?**  
   `useState` is a React Hook that lets functional components store and manage local state. It is used so the UI can react to changing data (like form input, counters, toggles, etc.).

2. **What does useState return and how do you update state using it?**  
   It returns an array with two items: `[stateValue, setStateValue]`. You update state by calling the setter function, for example: `setCount(count + 1)`.

3. **What happens when you call the state update function (setState) in React?**  
   React schedules a re-render of that component. During the next render, React uses the new state value and updates the UI where needed.

4. **Why should state not be mutated directly in React?**  
   Direct mutation can prevent React from detecting changes correctly, causing stale UI and bugs. State should be treated as immutable and updated by creating a new value.

5. **What is a functional update in useState and when should it be used?**  
   A functional update passes a function to the setter: `setCount(prev => prev + 1)`. Use it when new state depends on previous state, especially with multiple rapid updates.

6. **How do you update state when the state value is an object?**  
   Create a new object and copy existing properties, then override what changes:
   `setUser(prev => ({ ...prev, name: "Keerthana" }))`.

7. **How do you update state when the state value is an array?**  
   Create a new array using methods like spread, `map`, or `filter`:
   `setItems(prev => [...prev, newItem])`.

8. **What happens if you update state with the same value that it already has?**  
   React compares values (shallowly for primitives/references). If the value is effectively the same, React may skip re-rendering for performance.

9. **What is lazy initialization in useState?**  
   Instead of passing a value directly, pass a function: `useState(() => expensiveCalculation())`. React runs it only on the initial render, which improves performance for expensive setup.

10. **What are some situations where using useState is not the best choice?**  
   - Complex state transitions: use `useReducer`.
   - Shared/global state across many components: use Context, Redux, Zustand, etc.
   - Server/cache state (API data syncing): use tools like React Query.
   - Values that do not trigger UI updates: use `useRef`.
