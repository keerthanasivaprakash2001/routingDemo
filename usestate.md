# Section 2: useEffect Questions

1. **What is useEffect and why is it used in React?**  
   `useEffect` is a React Hook used to run side effects in functional components, such as API calls, subscriptions, timers, or manual DOM interactions.

2. **What is the purpose of the dependency array in useEffect?**  
   The dependency array tells React when to re-run the effect by tracking specific values used inside it.

3. **What happens when the dependency array is empty (`[]`)?**  
   The effect runs once after the initial render (mount) and cleanup runs on unmount.

4. **What happens when the dependency array is not provided?**  
   The effect runs after every render, including re-renders.

5. **What happens when a value inside the dependency array changes?**  
   React runs cleanup for the previous effect (if provided), then runs the effect again with updated values.

6. **What is a cleanup function in useEffect and when does it run?**  
   A cleanup function is returned from `useEffect` and is used to remove side effects (unsubscribe, clear timers, etc.). It runs before the effect re-runs and when the component unmounts.

7. **Why should you not declare the useEffect callback function as async?**  
   `useEffect` expects the callback to return either nothing or a cleanup function, but an `async` function returns a Promise. Instead, define and call an inner async function.

8. **What are common mistakes developers make while using useEffect?**  
   - Missing dependencies, causing stale data bugs.
   - Adding unnecessary dependencies, causing extra runs or loops.
   - Updating state in a way that triggers infinite re-renders.
   - Forgetting cleanup for subscriptions/timers.
   - Using `useEffect` for logic that should be done during render or in event handlers.

9. **Why does useEffect sometimes run twice in development mode in React 18?**  
   In React 18 `StrictMode`, effects are intentionally mounted, cleaned up, and mounted again in development to help detect side-effect bugs. This does not happen in production builds.

10. **What are some cases where you should not use useEffect?**  
   - Pure value calculations from props/state (use normal variables or `useMemo` if needed).
   - Handling user actions directly (do it in event handlers).
   - Resetting state from props in avoidable patterns.
   - Storing values that do not need re-rendering (`useRef` can be better).
