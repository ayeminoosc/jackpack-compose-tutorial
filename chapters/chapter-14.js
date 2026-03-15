const chapter14 = {
    id: 14,
    title: "Performance Optimization",
    xp: 350,
    lessons: [
        {
            title: "Understanding Recomposition",
            content: `
                <h3>Recomposition Triggers</h3>
                <p>Recomposition happens when state changes. Smart recomposition only updates affected parts.</p>
                
                <h3>What Triggers Recomposition</h3>
                <ul>
                    <li>State value changes</li>
                    <li>Input parameters change</li>
                    <li>Parent recomposes with changed inputs</li>
                </ul>
                
                <h3>What Skips Recomposition</h3>
                <pre><code>@Composable
fun MyScreen() {
    var count by remember { mutableStateOf(0) }
    
    Column {
        // This recomposes when count changes
        Text("Count: $count")
        
        // This NEVER recomposes (no state dependency)
        Text("Static text")
        
        // This recomposes because it uses count
        Button(onClick = { count++ }) {
            Text("Click me")
        }
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Rule of Thumb:</strong>
                        <p>Only read state in composables that need to react to it. Keep static content separate.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Stability and Skippability",
            content: `
                <h3>Stable Types</h3>
                <p>Compose tracks "stability" to determine if it can skip recomposition.</p>
                
                <h3>Stable Types</h3>
                <ul>
                    <li>Primitives: Int, Long, Float, Boolean, String</li>
                    <li>All enum types</li>
                    <li>Classes marked @Immutable or @Stable</li>
                    <li>Classes with only stable properties</li>
                </ul>
                
                <h3>Unstable Types</h3>
                <ul>
                    <li>Classes with mutable properties (var)</li>
                    <li>Collections: List, Set, Map (by default)</li>
                    <li>Interfaces</li>
                </ul>
                
                <h3>Making Classes Stable</h3>
                <pre><code>// Option 1: @Immutable annotation
@Immutable
data class User(
    val id: String,
    val name: String
)

// Option 2: @Stable with defensive copies
@Stable
class UserState private constructor(
    private val _user: MutableStateFlow&lt;User&gt;
) {
    val user: User get() = _user.value
    
    fun update(user: User) {
        _user.value = user
    }
}</code></pre>
                
                <h3>Using Immutable Collections</h3>
                <pre><code>// Use kotlin.collections.immutable
implementation("org.jetbrains.kotlinx:kotlinx-collections-immutable:0.3.5")

// Use ImmutableList instead of List
data class UserList(
    val users: ImmutableList&lt;User&gt;
)</code></pre>
            `
        },
        {
            title: "Keys and Derived State",
            content: `
                <h3>Keys in Lists</h3>
                <p>Always provide keys for list items to help Compose track identity:</p>
                
                <pre><code>LazyColumn {
    items(
        items = users,
        key = { user -> user.id }  // Crucial for performance!
    ) { user ->
        UserItem(user)
    }
}</code></pre>
                
                <h3>Derived State</h3>
                <p>Use derivedStateOf to avoid unnecessary recomposition:</p>
                
                <pre><code>// Without derivedStateOf - recomputes on ANY scroll
val listState = rememberLazyListState()
val showButton = listState.firstVisibleItemIndex > 0

// With derivedStateOf - only recomputes when result changes
val showButton by remember {
    derivedStateOf {
        listState.firstVisibleItemIndex > 0
    }
}</code></pre>
                
                <h3>Complex Filtering Example</h3>
                <pre><code>val filteredItems by remember {
    derivedStateOf {
        items
            .filter { it.isActive }
            .sortedBy { it.name }
            .take(20)
    }
}</code></pre>
                
                <div class="highlight-box">
                    <strong>When to use derivedStateOf:</strong>
                    <p>When a value depends on other state but you only want to recompose when the RESULT changes, not the input.</p>
                </div>
            `
        },
        {
            title: "Avoiding Common Pitfalls",
            content: `
                <h3>1. Don't Use Unstable Parameters</h3>
                <pre><code>// BAD: Lambda created on every recomposition
Button(onClick = { doSomething() }) { }

// GOOD: Stable lambda reference
val onClick = remember { { doSomething() } }
Button(onClick = onClick) { }

// OR: Use lambda parameter
@Composable
fun MyButton(onClick: () -> Unit) {
    Button(onClick = onClick) { }
}</code></pre>
                
                <h3>2. Don't Read State Too Early</h3>
                <pre><code>// BAD: Reads state, causes full recomposition
@Composable
fun ItemList(items: List&lt;Item&gt;, selectedItem: Item?) {
    Column {
        items.forEach { item ->
            ItemRow(
                item = item,
                isSelected = item == selectedItem  // State read here!
            )
        }
    }
}

// GOOD: Only affected items recompose
@Composable
fun ItemList(items: List&lt;Item&gt;, selectedId: String?) {
    Column {
        items.forEach { item ->
            ItemRow(
                item = item,
                selectedId = selectedId
            )
        }
    }
}

@Composable
fun ItemRow(item: Item, selectedId: String?) {
    val isSelected = item.id == selectedId  // State read here
    // ...
}</code></pre>
                
                <h3>3. Don't Create Objects in Composition</h3>
                <pre><code>// BAD: New object every recomposition
Text(
    style = TextStyle(fontSize = 16.sp),  // Creates new object!
    text = "Hello"
)

// GOOD: Remember the object
val textStyle = remember { TextStyle(fontSize = 16.sp) }
Text(style = textStyle, text = "Hello")</code></pre>
            `
        },
        {
            title: "Composition Tracing",
            content: `
                <h3>Layout Inspector</h3>
                <p>Use Android Studio's Layout Inspector to see recompositions in real-time.</p>
                
                <p>Steps:</p>
                <ol>
                    <li>Run app on emulator/device</li>
                    <li>View → Tool Windows → Layout Inspector</li>
                    <li>Enable "Show recomposition counts"</li>
                </ol>
                
                <h3>Tracing in Code</h3>
                <pre><code>class RecompositionTracer {
    private var compositionCount = 0
    
    @Composable
    fun traceCompositions(name: String, content: @Composable () -> Unit) {
        compositionCount++
        println("$name composition #$compositionCount")
        content()
    }
}

// Usage
@Composable
fun MyScreen() {
    traceCompositions("MyScreen") {
        // Content
    }
}</code></pre>
                
                <h3>Report Composition</h3>
                <pre><code>Button(
    onClick = { },
    modifier = Modifier.reportDraw()
) {
    Text("Click")
}</code></pre>
            `
        },
        {
            title: "Memory Management",
            content: `
                <h3>Avoid Memory Leaks</h3>
                <pre><code>// BAD: Activity reference in ViewModel
class MyViewModel(activity: Activity) : ViewModel() {
    // Activity leaks when ViewModel survives config change
}

// GOOD: Use Application context or nothing
class MyViewModel(
    private val application: Application
) : ViewModel() {
    // Application context is safe
}</code></pre>
                
                <h3>DisposableEffect for Cleanup</h3>
                <pre><code>DisposableEffect(key1) {
    // Setup
    val listener = MyListener()
    
    onDispose {
        // Cleanup - prevents leaks
        listener.unregister()
    }
}</code></pre>
                
                <h3>Image Loading Best Practices</h3>
                <pre><code>// Use Coil with proper configuration
AsyncImage(
    model = ImageRequest.Builder(LocalContext.current)
        .data(url)
        .crossfade(true)
        .memoryCachePolicy(CachePolicy.ENABLED)
        .diskCachePolicy(CachePolicy.ENABLED)
        .build(),
    contentDescription = null
)</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💾</span>
                    <div class="tip-content">
                        <strong>Memory Tips:</strong>
                        <ul>
                            <li>Always clean up listeners in DisposableEffect</li>
                            <li>Don't hold Activity/Fragment references in ViewModel</li>
                            <li>Use image loading libraries with caching</li>
                        </ul>
                    </div>
                </div>
            `
        }
    ],
    quiz: [
        {
            question: "What makes a class 'stable' in Compose?",
            options: [
                "Having no methods",
                "Having only immutable properties and being marked @Immutable",
                "Being a data class",
                "Having only primitive properties"
            ],
            correct: 1,
            explanation: "A class is stable if all its properties are stable and/or it's marked with @Immutable or @Stable."
        },
        {
            question: "What does derivedStateOf do?",
            options: [
                "Creates a new state",
                "Reduces recomposition by only updating when result changes",
                "Makes state immutable",
                "Shares state between composables"
            ],
            correct: 1,
            explanation: "derivedStateOf creates a state that only triggers recomposition when its derived value changes."
        },
        {
            question: "Why should you use keys in LazyColumn?",
            options: [
                "For styling",
                "To help Compose track item identity for efficient updates",
                "For sorting",
                "For accessibility"
            ],
            correct: 1,
            explanation: "Keys help Compose identify which items changed, enabling efficient recomposition."
        },
        {
            question: "What causes unnecessary recomposition?",
            options: [
                "Using val instead of var",
                "Creating objects in composition body without remember",
                "Using data classes",
                "Having too many composable functions"
            ],
            correct: 1,
            explanation: "Creating new objects in the composition body without remember causes them to be recreated on every recomposition."
        },
        {
            question: "How do you clean up resources in Compose?",
            options: [
                "onDestroy()",
                "DisposableEffect with onDispose",
                "cleanup()",
                "onCleared()"
            ],
            correct: 1,
            explanation: "Use DisposableEffect with onDispose block to clean up resources when the composable leaves composition."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Make a data class immutable:",
            code: `@______
data class User(
    val id: String,
    val name: String
)`,
            blanks: ["Immutable"],
            hints: ["This annotation marks a class as immutable for Compose optimization"]
        },
        {
            type: "fill-blank",
            question: "Create derived state:",
            code: `val showButton by remember {
    ______ {
        scrollState.value > 0
    }
}`,
            blanks: ["derivedStateOf"],
            hints: ["This function creates state that only updates when result changes"]
        }
    ],
    codeChallenge: {
        title: "Optimize a Performance-Issued Component",
        description: "Fix performance issues in a list component.",
        requirements: [
            "Add keys to list items",
            "Use derivedStateOf for filtering",
            "Make data class stable",
            "Avoid creating objects in composition",
            "Use remember for expensive computations"
        ],
        starterCode: `import androidx.compose.foundation.lazy.*
import androidx.compose.runtime.*

data class Item(
    val id: String,
    val name: String,
    val isActive: Boolean
)

@Composable
fun ItemList(
    items: List<Item>,
    filter: String
) {
    // TODO: Optimize this component
    // 1. Add keys
    // 2. Use derivedStateOf for filtering
    // 3. Make Item stable
    
    LazyColumn {
        items(items.filter { it.name.contains(filter, ignoreCase = true) }) { item ->
            ItemRow(item = item)
        }
    }
}

@Composable
fun ItemRow(item: Item) {
    Text(item.name)
}`,
        solution: `import androidx.compose.foundation.lazy.*
import androidx.compose.runtime.*
import androidx.compose.material3.Text
import androidx.compose.foundation.layout.Column
import androidx.compose.ui.Modifier

@Immutable
data class Item(
    val id: String,
    val name: String,
    val isActive: Boolean
)

@Composable
fun ItemList(
    items: List<Item>,
    filter: String
) {
    // Use derivedStateOf for filtering - only recomputes when result changes
    val filteredItems by remember {
        derivedStateOf {
            if (filter.isBlank()) {
                items
            } else {
                items.filter { 
                    it.name.contains(filter, ignoreCase = true) 
                }
            }
        }
    }
    
    LazyColumn {
        items(
            items = filteredItems,
            key = { item -> item.id }  // Key for efficient updates
        ) { item ->
            ItemRow(item = item)
        }
    }
}

@Composable
fun ItemRow(item: Item) {
    // Item is now stable, so this won't recompose unnecessarily
    Text(item.name)
}`
    },
    badge: {
        icon: "⚡",
        name: "Performance Pro",
        description: "Mastered performance optimization"
    }
};