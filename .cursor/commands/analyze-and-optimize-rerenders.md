# Analyze and Optimize Re-renders

**Purpose**: Analyze React components for unnecessary re-renders and optimize with `useMemo` and `useCallback`.

## What This Command Does

1. **Identifies Re-render Issues**:
   - Functions defined inside components that should use `useCallback`
   - Complex computations that should use `useMemo`
   - Object/array literals passed as props that cause re-renders
   - Inline arrow functions in JSX props
   - Dependencies that trigger excessive re-renders

2. **Optimization Patterns**:

### Use `useCallback` for:
```tsx
// ❌ Before - Function recreated on every render
const handleClick = () => {
  doSomething(value)
}

// ✅ After - Function memoized
const handleClick = useCallback(() => {
  doSomething(value)
}, [value])
```

### Use `useMemo` for:
```tsx
// ❌ Before - Expensive computation on every render
const filteredItems = items.filter(item => item.active)
  .map(item => ({ ...item, computed: expensive(item) }))

// ✅ After - Computation memoized
const filteredItems = useMemo(() => 
  items.filter(item => item.active)
    .map(item => ({ ...item, computed: expensive(item) }))
, [items])
```

### Use `useMemo` for object/array props:
```tsx
// ❌ Before - New object reference on every render
<Component 
  config={{ theme: 'dark', size: 'large' }}
  items={[1, 2, 3]}
/>

// ✅ After - Stable object reference
const config = useMemo(() => ({ 
  theme: 'dark', 
  size: 'large' 
}), [])

const items = useMemo(() => [1, 2, 3], [])

<Component config={config} items={items} />
```

## Analysis Checklist

When analyzing a component, check for:

- [ ] **Event Handlers**: Functions passed as props to child components
- [ ] **Derived State**: Computed values from props/state
- [ ] **Filter/Map/Reduce**: Array operations that could be expensive
- [ ] **Object/Array Literals**: Non-primitive values passed as props
- [ ] **Context Values**: Objects passed to Context Providers
- [ ] **Inline Functions**: Arrow functions in JSX attributes
- [ ] **Unnecessary Dependencies**: Dependencies causing frequent re-renders

## Optimization Guidelines

### 1. Event Handlers with Dependencies
```tsx
// ✅ Memoize event handlers passed to child components
const handleSubmit = useCallback((data: FormData) => {
  api.submit(data)
  onSuccess?.(data)
}, [onSuccess])

<Form onSubmit={handleSubmit} />
```

### 2. Expensive Computations
```tsx
// ✅ Memoize expensive operations
const sortedAndFilteredData = useMemo(() => {
  return data
    .filter(item => item.status === filter)
    .sort((a, b) => a.priority - b.priority)
}, [data, filter])
```

### 3. Context Provider Values
```tsx
// ✅ Memoize context values to prevent unnecessary re-renders
const value = useMemo(() => ({
  user,
  logout,
  updateProfile
}), [user, logout, updateProfile])

<UserContext.Provider value={value}>
  {children}
</UserContext.Provider>
```

### 4. Component Props Objects
```tsx
// ✅ Memoize complex prop objects
const animationConfig = useMemo(() => ({
  duration: 300,
  easing: 'ease-out',
  delay: isVisible ? 0 : 100
}), [isVisible])

<AnimatedComponent config={animationConfig} />
```

### 5. Array/Object Transformations
```tsx
// ✅ Memoize transformed data
const enrichedItems = useMemo(() => 
  items.map(item => ({
    ...item,
    formatted: formatItem(item),
    metadata: getMetadata(item.id)
  }))
, [items])
```

## When NOT to Optimize

Don't over-optimize these cases:

- **Simple primitive operations**: `const double = count * 2`
- **Component-level computations**: Operations that run once per component
- **Leaf components**: Components with no children
- **Primitive props**: Strings, numbers, booleans passed as props
- **Simple event handlers**: Handlers that don't have dependencies

## Output Format

When using this command, provide:

1. **Issues Found**: List all re-render issues with line numbers
2. **Optimization Recommendations**: Specific `useMemo`/`useCallback` implementations
3. **Priority Level**: High/Medium/Low based on performance impact
4. **Code Snippets**: Before/after code examples
5. **Dependency Analysis**: List all dependencies and verify correctness

## Example Analysis Output

### Re-render Analysis: ComponentName

#### High Priority Issues

1. **Line 45**: Event handler `handleClick` recreated on every render
   - Impact: Child component re-renders unnecessarily
   - Fix: Wrap with `useCallback`
   
2. **Line 78**: Expensive filter/map operation in render
   - Impact: Performance degradation with large datasets
   - Fix: Wrap with `useMemo`

#### Medium Priority Issues

3. **Line 92**: Object literal passed as prop
   - Impact: Breaks React.memo optimization
   - Fix: Extract to `useMemo`

#### Optimized Code

```tsx
// Before
const MyComponent = ({ items, onSelect }) => {
  const handleClick = (id) => {
    onSelect(id)
  }
  
  const filtered = items.filter(i => i.active)
  
  return (
    <List 
      items={filtered}
      onItemClick={handleClick}
      config={{ theme: 'dark' }}
    />
  )
}

// After
const MyComponent = ({ items, onSelect }) => {
  const handleClick = useCallback((id) => {
    onSelect(id)
  }, [onSelect])
  
  const filtered = useMemo(() => 
    items.filter(i => i.active)
  , [items])
  
  const config = useMemo(() => ({ 
    theme: 'dark' 
  }), [])
  
  return (
    <List 
      items={filtered}
      onItemClick={handleClick}
      config={config}
    />
  )
}
```

## Project-Specific Patterns

For this Next.js + GSAP project:

### Anim Component Usage
```tsx
// ✅ Memoize animation configs
const AnimatedSection = ({ items, variant }) => {
  const animProps = useMemo(() => ({
    variant,
    delay: 200,
    cascade: true
  }), [variant])
  
  return (
    <Anim {...animProps}>
      {items.map(item => <Item key={item.id} {...item} />)}
    </Anim>
  )
}
```

### GSAP Animations
```tsx
// ✅ Memoize GSAP timeline configs
const useGSAPAnimation = (trigger: RefObject<HTMLElement>) => {
  const animation = useMemo(() => ({
    scrollTrigger: {
      trigger: trigger.current,
      start: "top center",
      end: "bottom center",
    },
    duration: 1,
    ease: "power2.out"
  }), [trigger])
  
  return animation
}
```

### Swiper Components
```tsx
// ✅ Memoize Swiper configs
const SwiperSection = ({ slides, autoplay }) => {
  const swiperConfig = useMemo(() => ({
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: autoplay ? { delay: 3000 } : false,
    pagination: { clickable: true }
  }), [autoplay])
  
  return <Swiper {...swiperConfig}>{slides}</Swiper>
}
```